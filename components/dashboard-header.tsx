import { MessageCircle } from "lucide-react"

export function DashboardHeader() {
  return (
    <header className="border-b bg-card">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#25D366]">
            <MessageCircle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold">WhatsApp Sender</h1>
            <p className="text-sm text-muted-foreground">Gerenciador de Mensagens em Massa</p>
          </div>
        </div>
      </div>
    </header>
  )
}
