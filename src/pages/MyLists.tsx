import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import CompanyAvatar from '../components/CompanyAvatar'
import { companies, type Company } from '../data/companies'
import { PlusIcon, TrashIcon, ListIcon } from '../components/icons'

type Status = 'Interested' | 'Applied' | 'Spoke with' | 'Offer'

interface TrackedCompany {
  id: string
  status: Status
}

interface List {
  id: string
  name: string
  items: TrackedCompany[]
}

const statuses: Status[] = ['Interested', 'Applied', 'Spoke with', 'Offer']
const statusTone: Record<Status, 'neutral' | 'maroon' | 'gold' | 'green'> = {
  Interested: 'neutral',
  Applied: 'maroon',
  'Spoke with': 'gold',
  Offer: 'green',
}

let uid = 0
const newId = () => `list-${Date.now()}-${uid++}`

export default function MyLists() {
  const [lists, setLists] = useState<List[]>([
    {
      id: 'default',
      name: 'My Top Targets',
      items: [
        { id: companies[2].id, status: 'Interested' },
        { id: companies[3].id, status: 'Applied' },
      ],
    },
  ])
  const [activeId, setActiveId] = useState('default')
  const [newListName, setNewListName] = useState('')
  const [adding, setAdding] = useState('')

  const active = lists.find((l) => l.id === activeId) ?? lists[0]

  const companyById = (id: string): Company | undefined => companies.find((c) => c.id === id)

  const createList = () => {
    const name = newListName.trim()
    if (!name) return
    const id = newId()
    setLists((prev) => [...prev, { id, name, items: [] }])
    setActiveId(id)
    setNewListName('')
  }

  const deleteList = (id: string) => {
    setLists((prev) => {
      const next = prev.filter((l) => l.id !== id)
      if (activeId === id && next.length) setActiveId(next[0].id)
      return next
    })
  }

  const addCompany = (companyId: string) => {
    if (!companyId || !active) return
    setLists((prev) =>
      prev.map((l) =>
        l.id === active.id && !l.items.some((i) => i.id === companyId)
          ? { ...l, items: [...l.items, { id: companyId, status: 'Interested' }] }
          : l,
      ),
    )
    setAdding('')
  }

  const setStatus = (companyId: string, status: Status) => {
    setLists((prev) =>
      prev.map((l) =>
        l.id === active.id
          ? { ...l, items: l.items.map((i) => (i.id === companyId ? { ...i, status } : i)) }
          : l,
      ),
    )
  }

  const removeCompany = (companyId: string) => {
    setLists((prev) =>
      prev.map((l) =>
        l.id === active.id ? { ...l, items: l.items.filter((i) => i.id !== companyId) } : l,
      ),
    )
  }

  const available = companies.filter((c) => !active?.items.some((i) => i.id === c.id))

  return (
    <div>
      <PageHeader
        eyebrow="Reach Feature"
        title="My Lists"
        description="Build trackers for the companies you care about and keep tabs on where you stand with each one."
        actions={<Badge tone="gold">Preview</Badge>}
      />

      <div className="mx-auto grid max-w-content grid-cols-1 gap-6 px-4 py-8 md:px-6 lg:grid-cols-[280px_1fr]">
        {/* Sidebar: lists */}
        <div className="space-y-4">
          <Card className="p-4">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500">
              Your lists
            </h2>
            <div className="space-y-1">
              {lists.map((l) => (
                <button
                  key={l.id}
                  onClick={() => setActiveId(l.id)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition ${
                    activeId === l.id
                      ? 'bg-maroon text-cream'
                      : 'text-gray-700 hover:bg-cream-100'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <ListIcon className="h-4 w-4 flex-shrink-0" /> {l.name}
                  </span>
                  <span
                    className={`ml-2 rounded-full px-1.5 text-xs ${
                      activeId === l.id ? 'bg-cream/20' : 'bg-black/5'
                    }`}
                  >
                    {l.items.length}
                  </span>
                </button>
              ))}
            </div>
          </Card>

          <Card className="p-4">
            <h2 className="mb-2 text-sm font-semibold text-maroon-deep">New list</h2>
            <div className="flex gap-2">
              <Input
                id="new-list"
                placeholder="e.g. Aerospace"
                value={newListName}
                onChange={(e) => setNewListName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && createList()}
                className="flex-1"
              />
              <Button onClick={createList} className="flex-shrink-0 px-3">
                <PlusIcon className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        </div>

        {/* Active list */}
        <div>
          {active ? (
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-semibold text-maroon-deep">
                  {active.name}
                </h2>
                {lists.length > 1 && (
                  <button
                    onClick={() => deleteList(active.id)}
                    className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                  >
                    <TrashIcon className="h-4 w-4" /> Delete list
                  </button>
                )}
              </div>

              {/* Add company */}
              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <select
                  value={adding}
                  onChange={(e) => setAdding(e.target.value)}
                  className="flex-1 rounded-lg border border-black/10 bg-white px-3.5 py-2.5 text-sm shadow-sm focus:border-maroon/50 focus:outline-none focus:ring-2 focus:ring-maroon/20"
                >
                  <option value="">Add a company to this list&hellip;</option>
                  {available.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <Button onClick={() => addCompany(adding)} className="flex-shrink-0">
                  <PlusIcon className="h-4 w-4" /> Add
                </Button>
              </div>

              {/* Items */}
              <div className="mt-5 space-y-3">
                {active.items.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-black/10 py-12 text-center text-sm text-gray-500">
                    No companies yet. Add one above to start tracking.
                  </div>
                ) : (
                  active.items.map((item) => {
                    const c = companyById(item.id)
                    if (!c) return null
                    return (
                      <div
                        key={item.id}
                        className="flex flex-col gap-3 rounded-xl border border-black/5 p-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <Link
                          to={`/companies/${c.id}`}
                          className="flex items-center gap-3 hover:opacity-90"
                        >
                          <CompanyAvatar name={c.name} color={c.logoColor} size="sm" />
                          <div>
                            <p className="font-medium text-maroon-deep">{c.name}</p>
                            <p className="text-xs text-gray-500">Booth {c.booth}</p>
                          </div>
                        </Link>
                        <div className="flex items-center gap-2">
                          <select
                            value={item.status}
                            onChange={(e) => setStatus(item.id, e.target.value as Status)}
                            className="rounded-lg border border-black/10 bg-white px-2.5 py-1.5 text-sm focus:border-maroon/50 focus:outline-none focus:ring-2 focus:ring-maroon/20"
                          >
                            {statuses.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                          <Badge tone={statusTone[item.status]}>{item.status}</Badge>
                          <button
                            onClick={() => removeCompany(item.id)}
                            className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                            aria-label={`Remove ${c.name}`}
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    )
                  })
                )}
              </div>
            </Card>
          ) : (
            <Card className="p-10 text-center text-gray-500">
              Create a list to get started.
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
