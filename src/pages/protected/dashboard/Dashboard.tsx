import { Header } from "@/components/header/Header"
import { Sidebar } from "@/components/dashboard/Sidebar"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  const handleJoinMeeting = () => {
    const roomName = "student-dashboard-room"
    const displayName = "Sophia"
    const jitsiUrl = `https://meet.jit.si/${roomName}?userInfo.displayName=${encodeURIComponent(displayName)}`

    // Open Jitsi Meet in a new tab
    window.open(jitsiUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="flex min-h-screen bg-muted/60">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex flex-1 items-center justify-center">
          <div className="text-center space-y-6">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-foreground">Welcome to Video Conference</h1>
              <p className="text-lg text-muted-foreground">
                Click the button below to join your meeting
              </p>
            </div>

            <Button
              onClick={handleJoinMeeting}
              size="lg"
              className="px-8 py-3 text-lg font-semibold"
            >
              Join Meeting
            </Button>
          </div>
        </main>
      </div>
    </div>
  )
}
