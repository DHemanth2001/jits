import React, { useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface JitsiMeetProps {
  roomName?: string;
  displayName?: string;
  onMeetingEnd?: () => void;
}

declare global {
  interface Window {
    JitsiMeetExternalAPI: any;
  }
}

export const JitsiMeet: React.FC<JitsiMeetProps> = ({
  roomName = 'default-room',
  displayName = 'Student',
  onMeetingEnd
}) => {
  const jitsiContainerRef = useRef<HTMLDivElement>(null);
  const [jitsiApi, setJitsiApi] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadJitsiScript = () => {
      return new Promise((resolve, reject) => {
        if (window.JitsiMeetExternalAPI) {
          resolve(true);
          return;
        }

        const script = document.createElement('script');
        script.src = 'https://meet.jit.si/external_api.js';
        script.async = true;
        script.onload = () => resolve(true);
        script.onerror = () => reject(new Error('Failed to load Jitsi script'));
        document.head.appendChild(script);
      });
    };

    const initializeJitsi = async () => {
      try {
        await loadJitsiScript();
        
        if (!jitsiContainerRef.current) return;

        const options = {
          roomName: roomName,
          width: '100%',
          height: 500,
          parentNode: jitsiContainerRef.current,
          userInfo: {
            displayName: displayName,
          },
          configOverwrite: {
            startWithAudioMuted: true,
            startWithVideoMuted: true,
            enableWelcomePage: false,
            prejoinPageEnabled: false,
          },
          interfaceConfigOverwrite: {
            TOOLBAR_BUTTONS: [
              'microphone', 'camera', 'closedcaptions', 'desktop', 'fullscreen',
              'fodeviceselection', 'hangup', 'profile', 'chat', 'recording',
              'livestreaming', 'etherpad', 'sharedvideo', 'settings', 'raisehand',
              'videoquality', 'filmstrip', 'invite', 'feedback', 'stats', 'shortcuts',
              'tileview', 'videobackgroundblur', 'download', 'help', 'mute-everyone'
            ],
            SHOW_JITSI_WATERMARK: false,
            SHOW_WATERMARK_FOR_GUESTS: false,
            SHOW_BRAND_WATERMARK: false,
            SHOW_POWERED_BY: false,
          },
        };

        const api = new window.JitsiMeetExternalAPI('meet.jit.si', options);
        
        api.addEventListeners({
          readyToClose: () => {
            console.log('Meeting ended');
            onMeetingEnd?.();
          },
          videoConferenceJoined: () => {
            console.log('Joined video conference');
            setIsLoading(false);
          },
          videoConferenceLeft: () => {
            console.log('Left video conference');
            onMeetingEnd?.();
          },
          error: (error: any) => {
            console.error('Jitsi error:', error);
            setError('Failed to join meeting');
            setIsLoading(false);
          }
        });

        setJitsiApi(api);
      } catch (err) {
        console.error('Error initializing Jitsi:', err);
        setError('Failed to load video conference');
        setIsLoading(false);
      }
    };

    initializeJitsi();

    return () => {
      if (jitsiApi) {
        jitsiApi.dispose();
      }
    };
  }, [roomName, displayName, onMeetingEnd]);

  const handleEndMeeting = () => {
    if (jitsiApi) {
      jitsiApi.executeCommand('hangup');
    }
  };

  if (error) {
    return (
      <Card className="rounded-2xl border border-border/70">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-foreground">Video Conference</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <p className="text-sm text-muted-foreground mb-4">{error}</p>
            <Button 
              onClick={() => window.location.reload()} 
              variant="outline"
              size="sm"
            >
              Retry
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-2xl border border-border/70">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold text-foreground">Video Conference</CardTitle>
        <div className="flex gap-2">
          <Button 
            onClick={handleEndMeeting}
            variant="outline"
            size="sm"
            className="text-red-600 hover:text-red-700"
          >
            End Meeting
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <span className="ml-2 text-sm text-muted-foreground">Loading video conference...</span>
          </div>
        )}
        <div 
          ref={jitsiContainerRef} 
          className="w-full rounded-lg overflow-hidden"
          style={{ minHeight: '500px' }}
        />
      </CardContent>
    </Card>
  );
};

export default JitsiMeet;
