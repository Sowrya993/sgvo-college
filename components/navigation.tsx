"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { Menu, X } from "lucide-react"

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/campus", label: "Campus" },
  { href: "/facilities", label: "Facilities" },
  { href: "/faculty", label: "Faculty" },
  { href: "/contact", label: "Contact" },
]

export default function Navigation() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)
  const closeMenu = () => setIsOpen(false)

  return (
    <nav className="fixed top-20 sm:top-24 md:top-32 left-0 right-0 z-40 bg-gray-900 shadow-lg h-12 flex items-center">
      <div className="container mx-auto px-4 h-full">
        {/* Desktop Navigation */}
        <ul className="hidden md:flex justify-center items-center h-full flex-wrap">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "px-3 py-2 text-white hover:text-yellow-400 hover:bg-gray-800 transition-colors duration-200 font-medium text-base rounded-md whitespace-nowrap",
                  pathname === item.href ? "text-yellow-400 bg-gray-800" : "",
                )}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Navigation */}
        <div className="md:hidden flex justify-between items-center h-full">
          <span className="text-white font-semibold text-base">Menu</span>
          <button
            onClick={toggleMenu}
            className="text-white hover:text-yellow-400 transition-colors p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-gray-900 border-t border-gray-700 shadow-lg">
            <ul className="py-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "block px-4 py-3 text-white hover:text-yellow-400 hover:bg-gray-800 transition-colors duration-200 font-medium",
                      pathname === item.href ? "text-yellow-400 bg-gray-800" : "",
                    )}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  )
}
