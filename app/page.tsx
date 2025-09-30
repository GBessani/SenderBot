"use client"

import { useEffect,useState } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { ContactsPanel } from "@/components/contacts-panel"
import { MessageComposer } from "@/components/message-composer"


export type Contact = {
  id: string
  name: string
  phone: string
  tags: string[]
  addedAt: Date
}

export type FilterOptions = {
  searchTerm: string
  selectedTags: string[]
}

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [selectedContacts, setSelectedContacts] = useState<string[]>([])
  const [filters, setFilters] = useState<FilterOptions>({
    searchTerm: "",
    selectedTags: [],
  }
)
const [loading, setLoading] = useState(true) // NOVO

  useEffect(() => {
    const saved = localStorage.getItem("contacts")
    if (saved) {
      const parsed = JSON.parse(saved)
      setContacts(
        parsed.map((c: any) => ({
          ...c,
          addedAt: new Date(c.addedAt),
        }))
      )
    }
    setLoading(false) // NOVO
  }, [])

useEffect(() => {
    if (!loading) {
      localStorage.setItem("contacts", JSON.stringify(contacts))
    }
  }, [contacts, loading])


  const addContact = (contact: Omit<Contact, "id" | "addedAt">) => {
    const newContact: Contact = {
      ...contact,
      id: crypto.randomUUID(),
      addedAt: new Date(),
    }
    setContacts((prev) => [...prev, newContact])
  }

  const removeContact = (id: string) => {
    setContacts((prev) => prev.filter((c) => c.id !== id))
    setSelectedContacts((prev) => prev.filter((cId) => cId !== id))
  }

  const toggleContactSelection = (id: string) => {
    setSelectedContacts((prev) => (prev.includes(id) ? prev.filter((cId) => cId !== id) : [...prev, id]))
  }

  const selectAll = () => {
    const filteredIds = getFilteredContacts().map((c) => c.id)
    setSelectedContacts(filteredIds)
  }

  const deselectAll = () => {
    setSelectedContacts([])
  }

  const getFilteredContacts = () => {
    return contacts.filter((contact) => {
      const matchesSearch =
        filters.searchTerm === "" ||
        contact.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        contact.phone.includes(filters.searchTerm)

      const matchesTags =
        filters.selectedTags.length === 0 || filters.selectedTags.some((tag) => contact.tags.includes(tag))

      return matchesSearch && matchesTags
    })
  }

  const allTags = Array.from(new Set(contacts.flatMap((c) => c.tags)))

  if (loading) {
    return <div className="p-8 text-center text-muted-foreground">Carregando contatos...</div>
  }

  return (
    
    <main className="min-h-screen bg-muted/30">
      <DashboardHeader />
      <div className="container mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ContactsPanel
              contacts={getFilteredContacts()}
              selectedContacts={selectedContacts}
              filters={filters}
              allTags={allTags}
              onAddContact={addContact}
              onRemoveContact={removeContact}
              onToggleSelection={toggleContactSelection}
              onSelectAll={selectAll}
              onDeselectAll={deselectAll}
              onFilterChange={setFilters}
            />
          </div>
          <div>
            <MessageComposer
              selectedCount={selectedContacts.length}
              selectedContacts={contacts.filter((c) => selectedContacts.includes(c.id))}
            />
          </div>
        </div>
      </div>
    </main>
  )
}
