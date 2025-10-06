import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Icons } from "@/components/icons"
import studentAvatar from "@/constants/appImages.ts"

export function Header() {
  return (
    <header className="flex flex-col gap-4 border-b border-border/60 px-6 py-4 backdrop-blur md:flex-row md:items-center md:justify-between" style={{ backgroundColor: '#F3F4F6' }}>
      <div className="flex w-full items-center gap-1 md:max-w-sm bg-white/80 rounded-xl px-3 border border-gray-300">
        <Icons.search className="h-5 w-5 text-muted-foreground" />
        <Input placeholder="Search..." className="h-10 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none" />
      </div>
      <div className="flex items-center gap-6">
        <Icons.bell className="h-5 w-5 text-muted-foreground" />
        <Avatar className="h-8 w-8">
          <AvatarImage src={studentAvatar.studentAvatar} alt="Student avatar" />
          <AvatarFallback>SK</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
