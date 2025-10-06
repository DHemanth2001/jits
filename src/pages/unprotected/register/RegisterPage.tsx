import { AuthCard } from "@/components/auth/auth-card"
import { RegisterForm } from "@/components/auth/register-form"

export default function RegisterPage() {
  return (
    <div className="register-page">
      <AuthCard
        heading="Create your account"
        subheading="Set up your study companion in just a minute."
        actionText="Already part of the community?"
      >
        <RegisterForm />
      </AuthCard>
    </div>
  )
}
