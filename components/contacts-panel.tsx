"use client"

import { useEffect } from "react"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Plus, Search, Filter, Trash2, Users, CheckSquare, Square } from "lucide-react"
import type { Contact, FilterOptions } from "@/app/page"

type ContactsPanelProps = {
  contacts: Contact[]
  selectedContacts: string[]
  filters: FilterOptions
  allTags: string[]
  onAddContact: (contact: Omit<Contact, "id" | "addedAt">) => void
  onRemoveContact: (id: string) => void
  onToggleSelection: (id: string) => void
  onSelectAll: () => void
  onDeselectAll: () => void
  onFilterChange: (filters: FilterOptions) => void
}

export function ContactsPanel({
  contacts,
  selectedContacts,
  filters,
  allTags,
  onAddContact,
  onRemoveContact,
  onToggleSelection,
  onSelectAll,
  onDeselectAll,
  onFilterChange,
}: ContactsPanelProps) {
  const [showAddForm, setShowAddForm] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [newContact, setNewContact] = useState({
    name: "",
    phone: "",
    tags: "",
  })


  const handleAddContact = () => {
    if (newContact.name && newContact.phone) {
      onAddContact({
        name: newContact.name,
        phone: newContact.phone,
        tags: newContact.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      })
      setNewContact({ name: "", phone: "", tags: "" })
      setShowAddForm(false)
    }
  }

  const toggleTagFilter = (tag: string) => {
    const newTags = filters.selectedTags.includes(tag)
      ? filters.selectedTags.filter((t) => t !== tag)
      : [...filters.selectedTags, tag]
    onFilterChange({ ...filters, selectedTags: newTags })
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            <CardTitle>Contatos ({contacts.length})</CardTitle>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)}>
              <Filter className="w-4 h-4 mr-2" />
              Filtros
            </Button>
            <Button size="sm" onClick={() => setShowAddForm(!showAddForm)}>
              <Plus className="w-4 h-4 mr-2" />
              Adicionar
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {showAddForm && (
          <Card className="bg-muted/50">
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome</Label>
                <Input
                  id="name"
                  placeholder="João Silva"
                  value={newContact.name}
                  onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Telefone (com DDD)</Label>
                <Input
                  id="phone"
                  placeholder="11999999999"
                  value={newContact.phone}
                  onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tags">Tags (separadas por vírgula)</Label>
                <Input
                  id="tags"
                  placeholder="cliente, vip, ativo"
                  value={newContact.tags}
                  onChange={(e) => setNewContact({ ...newContact, tags: e.target.value })}
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleAddContact} className="flex-1">
                  Adicionar Contato
                </Button>
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancelar
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nome ou telefone..."
              className="pl-10"
              value={filters.searchTerm}
              onChange={(e) => onFilterChange({ ...filters, searchTerm: e.target.value })}
            />
          </div>

          {showFilters && allTags.length > 0 && (
            <div className="p-4 border rounded-lg bg-muted/30 space-y-2">
              <Label className="text-sm font-medium">Filtrar por Tags:</Label>
              <div className="flex flex-wrap gap-2">
                {allTags.map((tag) => (
                  <Badge
                    key={tag}
                    variant={filters.selectedTags.includes(tag) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => toggleTagFilter(tag)}
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>

        {contacts.length > 0 && (
          <div className="flex items-center gap-2 py-2 border-b">
            <Button
              variant="ghost"
              size="sm"
              onClick={selectedContacts.length === contacts.length ? onDeselectAll : onSelectAll}
            >
              {selectedContacts.length === contacts.length ? (
                <CheckSquare className="w-4 h-4 mr-2" />
              ) : (
                <Square className="w-4 h-4 mr-2" />
              )}
              {selectedContacts.length === contacts.length ? "Desmarcar Todos" : "Selecionar Todos"}
            </Button>
            <span className="text-sm text-muted-foreground">{selectedContacts.length} selecionado(s)</span>
          </div>
        )}

        <div className="space-y-2 max-h-[500px] overflow-y-auto">
          {contacts.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Nenhum contato adicionado ainda</p>
              <p className="text-sm">Clique em "Adicionar" para começar</p>
            </div>
          ) : (
            contacts.map((contact) => (
              <div
                key={contact.id}
                className="flex items-center gap-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <Checkbox
                  checked={selectedContacts.includes(contact.id)}
                  onCheckedChange={() => onToggleSelection(contact.id)}
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{contact.name}</p>
                  <p className="text-sm text-muted-foreground">{contact.phone}</p>
                  {contact.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {contact.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
                <Button variant="ghost" size="icon" onClick={() => onRemoveContact(contact.id)}>
                  <Trash2 className="w-4 h-4 text-destructive" />
                </Button>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
