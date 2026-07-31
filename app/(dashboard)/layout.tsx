import DashboardGuard from '@/components/DashboardGuard'
import Sidebar from '@/components/Sidebar'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <DashboardGuard>
      <div className="min-h-screen bg-[#0b0e14] flex">
        <Sidebar />
        <main className="flex-1 min-w-0 p-4 lg:p-6 pt-16 lg:pt-6 overflow-auto bg-[#0b0e14]">
          {children}
        </main>
      </div>
    </DashboardGuard>
  )
}
