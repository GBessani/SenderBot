"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Send, MessageSquare, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { Contact } from "@/app/page"

type MessageComposerProps = {
  selectedCount: number
  selectedContacts: Contact[]
}

export function MessageComposer({ selectedCount, selectedContacts }: MessageComposerProps) {
  const [message, setMessage] = useState("")
  const [sending, setSending] = useState(false)

  // Adicione aqui:
  async function sendMessage(phone: string, message: string) {
    const response = await fetch('http://localhost:3001/send-message', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone, message }),
    });
    const data = await response.json();
    return data;
  }

  const handleSend = async () => {
    if (!message.trim() || selectedCount === 0) return

    setSending(true)
    // Envia para todos os contatos selecionados
    for (const contact of selectedContacts) {
      // Substitui variáveis {nome} e {telefone} na mensagem
      const personalized = message
        .replace(/{nome}/gi, contact.name)
        .replace(/{telefone}/gi, contact.phone)
      await sendMessage(contact.phone, personalized)
    }
    setSending(false)
    setMessage("")
    alert(`Mensagem enviada para ${selectedCount} contato(s)!`)
  }

  const charCount = message.length

  return (
    <Card className="sticky top-6">
      <CardHeader>
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5" />
          <CardTitle>Compor Mensagem</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            {selectedCount === 0
              ? "Selecione contatos para enviar mensagens"
              : `${selectedCount} contato(s) selecionado(s)`}
          </AlertDescription>
        </Alert>

        <div className="space-y-2">
          <Label htmlFor="message">Mensagem</Label>
          <Textarea
            id="message"
            placeholder="Digite sua mensagem aqui...&#10;&#10;Você pode usar variáveis:&#10;{nome} - Nome do contato&#10;{telefone} - Telefone do contato"
            className="min-h-[200px] resize-none"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>
              Variáveis: {"{nome}"}, {"{telefone}"}
            </span>
            <span>{charCount} caracteres</span>
          </div>
        </div>

        {selectedCount > 0 && (
          <div className="p-3 bg-muted rounded-lg space-y-2">
            <p className="text-sm font-medium">Prévia do envio:</p>
            <div className="text-sm text-muted-foreground space-y-1">
              {selectedContacts.slice(0, 3).map((contact) => (
                <div key={contact.id} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#25D366]" />
                  <span>{contact.name}</span>
                  <span className="text-xs">({contact.phone})</span>
                </div>
              ))}
              {selectedCount > 3 && <p className="text-xs italic">+ {selectedCount - 3} contato(s)...</p>}
            </div>
          </div>
        )}

        <Button
          className="w-full bg-[#25D366] hover:bg-[#20BA5A]"
          size="lg"
          onClick={handleSend}
          disabled={selectedCount === 0 || !message.trim() || sending}
        >
          <Send className="w-4 h-4 mr-2" />
          {sending ? "Enviando..." : `Enviar para ${selectedCount} contato(s)`}
        </Button>
      </CardContent>
    </Card>
  )
}
