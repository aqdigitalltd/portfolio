"use client"
import { useState } from "react"

const BurgerMenu = () => {
  const [open, setOpen] = useState(false)

  return (
    <button
      onClick={() => setOpen(!open)}
      className="flex h-11 w-11 flex-col items-center justify-center gap-1 border-2 border-transparent bg-white hover:bg-white active:border-transparent active:bg-neutral-200 focus:border-primary-600"
    >
      <div className="h-0.5 w-5 bg-neutral-900"></div>
      <div className="h-0.5 w-5 bg-neutral-900"></div>
      <div className="h-0.5 w-5 bg-neutral-900"></div>
    </button>
  )
}

export default BurgerMenu
