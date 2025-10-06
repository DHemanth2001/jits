import { AuthCard } from "@/components/auth/auth-card"
import { LoginForm } from "@/components/auth/login-form"

export default function LoginPage() {
  return (
    <div className="login-page">
      <AuthCard
        heading="Welcome back!"
        subheading="Access your personalized study dashboard."
        actionText="Don't have an account?"
      >
        <LoginForm />
      </AuthCard>
    </div>
  )
}
