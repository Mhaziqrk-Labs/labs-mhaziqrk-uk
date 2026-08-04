"use client"

import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowRight, Menu, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export interface MenuItem {
  href: string
  label: string
}

interface MenuVerticalProps {
  menuItems: MenuItem[]
  currentPath: string
}

const normalizePath = (path: string) => {
  const [pathname, hash] = path.split("#")
  const normalizedPathname = pathname.replace(/\/+$/, "") || "/"
  return hash ? `${normalizedPathname}#${hash}` : normalizedPathname
}

export function MenuVertical({ menuItems, currentPath }: MenuVerticalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!isOpen) return

    const closeOnOutsidePress = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setIsOpen(false)
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setIsOpen(false)
      triggerRef.current?.focus()
    }

    document.addEventListener("pointerdown", closeOnOutsidePress)
    document.addEventListener("keydown", closeOnEscape)
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePress)
      document.removeEventListener("keydown", closeOnEscape)
    }
  }, [isOpen])

  return (
    <div className="relative" ref={menuRef}>
      <button
        aria-controls="primary-menu"
        aria-expanded={isOpen}
        className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-raised)] px-3 text-sm font-semibold text-[var(--text)] transition-colors duration-100 ease-out hover:border-[var(--cyan)] hover:text-[var(--cyan-bright)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cyan-bright)]"
        onClick={() => setIsOpen((open) => !open)}
        ref={triggerRef}
        type="button"
      >
        {isOpen ? <X aria-hidden="true" className="size-4" /> : <Menu aria-hidden="true" className="size-4" />}
        Menu
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="absolute right-0 top-full z-50 mt-3 w-52 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-3 shadow-2xl shadow-black/40"
            exit={{ opacity: 0, y: -8 }}
            initial={{ opacity: 0, y: -8 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.15, ease: "easeOut" }}
          >
            <ul id="primary-menu" className="grid gap-1">
              {menuItems.map((item) => {
                const isActive = normalizePath(item.href) === normalizePath(currentPath)

                return (
                  <li key={item.href}>
                    <a
                      aria-current={isActive ? "page" : undefined}
                      className={`flex min-h-10 items-center gap-3 rounded-lg px-3 text-lg font-semibold tracking-tight transition-colors duration-100 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cyan-bright)] ${
                        isActive ? "text-[var(--cyan-bright)]" : "text-[var(--text)] hover:bg-white/5 hover:text-[var(--cyan-bright)]"
                      }`}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                    >
                      <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center">
                        {isActive && <ArrowRight className="size-5" strokeWidth={2.5} />}
                      </span>
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
