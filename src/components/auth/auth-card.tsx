
import { Link } from "react-router-dom"
import { useLocation } from "react-router-dom"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import studyComradeLogo from "@/constants/appImages.ts"

type AuthCardProps = {
    heading: string
    subheading: string
    children: React.ReactNode
    actionText: string
}

const tabs = [
    { href: "/", label: "Login" },
    { href: "/register", label: "Register" },
]

export function AuthCard({ heading, subheading, children, actionText }: AuthCardProps) {
    const pathname = useLocation().pathname

    return (
        <Card className="w-full max-w-md border border-border/70 shadow-lg">
            <CardHeader className="space-y-6 text-center">
                <div>
                    <div className="text-xl font-semibold text-primary flex items-center justify-center">
                        <img src={studyComradeLogo.studyComradeLogo} alt="StudyComrade" className="w-36 h-12" />
                    </div>
                    {/* <span className="text-xl font-semibold text-primary">StudyComrade</span> */}
                </div>
                <div className="flex items-center justify-center gap-2 rounded-full bg-white p-1">
                    {tabs.map((tab) => {
                        const isActive = pathname === tab.href
                        return (
                            <Button
                                key={tab.href}
                                asChild
                                size="sm"
                                variant={isActive ? "default" : "ghost"}
                                className={cn(
                                    "w-24 rounded-full text-sm font-medium transition",
                                    !isActive && "bg-transparent text-muted-foreground hover:bg-muted",
                                )}
                            >
                                <Link to={tab.href}>{tab.label}</Link>
                            </Button>
                        )
                    })}
                </div>
                <div className="space-y-1">
                    <h1 className="text-2xl font-semibold text-foreground text-balance">{heading}</h1>
                    <p className="text-sm text-muted-foreground text-balance">{subheading}</p>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                {children}
                <p className="text-center text-xs text-muted-foreground">
                    {actionText}{" "}
                    <Link to={pathname === "/" ? "/register" : "/"} className="font-medium text-primary">
                        {pathname === "/" ? "Create one" : "Sign in"}
                    </Link>
                </p>
            </CardContent>
        </Card>
    )
}
