import { useState } from 'react'
import { Plus } from 'lucide-react'

interface FaqItem {
  question: string
  answer: string
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index
        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-2xl border transition-colors"
            style={{
              borderColor: isOpen ? 'var(--blue-500)' : 'var(--line)',
              background: 'var(--paper-raised)',
            }}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="text-[15px] font-semibold" style={{ color: 'var(--ink)' }}>
                {item.question}
              </span>
              <Plus
                className="h-4 w-4 flex-shrink-0 transition-transform duration-300"
                style={{
                  color: 'var(--blue-500)',
                  transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                }}
              />
            </button>
            <div
              className="grid transition-all duration-300 ease-out"
              style={{ gridTemplateRows: isOpen ? '1fr' : '0fr', opacity: isOpen ? 1 : 0 }}
            >
              <div className="overflow-hidden px-5 pb-4 text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                {item.answer}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
