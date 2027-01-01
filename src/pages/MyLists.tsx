import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import { boothLabel, companies, type Company } from '../data/companies'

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

let uid = 0
const newId = () => `list-${Date.now()}-${uid++}`

export default function MyLists() {
  const [lists, setLists] = useState<List[]>([
    {
      id: 'default',
      name: 'My Top Targets',
      items: [],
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
      <PageHeader title="My Lists" description="Track companies and application status." />

      <div className="mx-auto grid max-w-content grid-cols-1 gap-10 px-4 py-10 md:px-6 lg:grid-cols-[240px_1fr]">
        <div>
          <p className="fair-label mb-3">Your lists</p>
          <div className="border-y border-black/10">
            {lists.map((l) => (
              <button
                key={l.id}
                onClick={() => setActiveId(l.id)}
                className={`flex w-full items-center justify-between border-b border-black/10 py-2.5 text-left text-sm last:border-b-0 ${
                  activeId === l.id ? 'font-medium text-maroon' : 'text-[#4a4a4a]'
                }`}
              >
                <span className="truncate">{l.name}</span>
                <span className="ml-2 text-xs text-[#8a8a8a]">{l.items.length}</span>
              </button>
            ))}
          </div>

          <div className="mt-6">
            <label className="fair-label mb-1.5 block" htmlFor="new-list">
              New list
            </label>
            <div className="flex gap-2">
              <input
                id="new-list"
                placeholder="List name"
                value={newListName}
                onChange={(e) => setNewListName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && createList()}
                className="fair-input"
              />
              <button type="button" onClick={createList} className="fair-btn fair-btn-primary">
                Add
              </button>
            </div>
          </div>
        </div>

        <div>
          {active ? (
            <div>
              <div className="flex items-center justify-between gap-4">
                <h2 className="fair-serif text-3xl text-maroon">{active.name}</h2>
                {lists.length > 1 && (
                  <button
                    onClick={() => deleteList(active.id)}
                    className="text-sm text-[#5c5c5c] hover:text-maroon"
                  >
                    Delete list
                  </button>
                )}
              </div>

              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                <select
                  value={adding}
                  onChange={(e) => setAdding(e.target.value)}
                  className="fair-select"
                >
                  <option value="">Add a company</option>
                  {available.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => addCompany(adding)}
                  className="fair-btn fair-btn-primary flex-shrink-0"
                >
                  Add
                </button>
              </div>

              <div className="mt-6 divide-y divide-black/10 border-y border-black/10">
                {active.items.length === 0 ? (
                  <p className="py-10 text-sm text-[#5c5c5c]">No companies yet.</p>
                ) : (
                  active.items.map((item) => {
                    const c = companyById(item.id)
                    if (!c) return null
                    return (
                      <div
                        key={item.id}
                        className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <Link to={`/companies/${c.id}`} className="hover:underline">
                          <p className="font-medium text-maroon">{c.name}</p>
                          <p className="text-xs text-[#5c5c5c]">Booth {boothLabel(c.booth)}</p>
                        </Link>
                        <div className="flex items-center gap-2">
                          <select
                            value={item.status}
                            onChange={(e) => setStatus(item.id, e.target.value as Status)}
                            className="fair-select w-auto"
                          >
                            {statuses.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                          <button
                            onClick={() => removeCompany(item.id)}
                            className="text-sm text-[#5c5c5c] hover:text-maroon"
                            aria-label={`Remove ${c.name}`}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    )
                  })
                )}
              </div>
            </div>
          ) : (
            <p className="text-sm text-[#5c5c5c]">Create a list to get started.</p>
          )}
        </div>
      </div>
    </div>
  )
}
