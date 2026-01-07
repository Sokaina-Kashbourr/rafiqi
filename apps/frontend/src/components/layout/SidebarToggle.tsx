import { ChevronsRight } from 'lucide-react'

interface SidebarToggleProps {
  open: boolean
  setOpen: (open: boolean) => void
}

export const SidebarToggle = ({ open, setOpen }: SidebarToggleProps) => {
  return (
    <button
      onClick={() => setOpen(!open)}
      className="w-full transition-colors hover:bg-gray-50 dark:hover:bg-gray-800"
    >
      <div className="flex items-center p-3">
        <div className="grid size-10 place-content-center">
          <ChevronsRight
            className={`h-4 w-4 transition-transform duration-300 text-gray-500 dark:text-gray-400 ${
              open ? 'rotate-180' : ''
            }`}
          />
        </div>
        {open && (
          <span
            className={`text-sm font-medium text-gray-600 dark:text-gray-300 transition-opacity duration-200 ${
              open ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Hide
          </span>
        )}
      </div>
    </button>
  )
}

