'use client'

import { useEffect, ReactNode } from 'react'
import { X } from 'lucide-react'

interface ModalProps {
  open: boolean
  onClose: () => void
  children: ReactNode
  title?: string
  wide?: boolean
}

export default function Modal({ open, onClose, children, title, wide }: ModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) {
      document.addEventListener('keydown', handleKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Panel */}
      <div
        className={`relative z-10 bg-forest border border-fern/30 rounded-lg shadow-2xl ${
          wide ? 'max-w-4xl w-full' : 'max-w-2xl w-full'
        } max-h-[90vh] overflow-y-auto`}
      >
        <div className="flex items-start justify-between p-6 border-b border-fern/20">
          {title && (
            <h2 className="font-display text-2xl text-cream">{title}</h2>
          )}
          <button
            onClick={onClose}
            className="ml-auto p-1 text-stone hover:text-brass transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}
