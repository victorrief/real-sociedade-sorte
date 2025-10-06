import { redirect } from "next/navigation"
import { isAdminAuthenticated } from "@/lib/admin-auth"
import { AdminLoginForm } from "@/components/admin-login-form"

export default async function AdminPage() {
  const isAuthenticated = await isAdminAuthenticated()

  if (isAuthenticated) {
    redirect("/admin/dashboard")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#005CA9] to-[#003d73] flex items-center justify-center p-4">
      <AdminLoginForm />
    </div>
  )
}
