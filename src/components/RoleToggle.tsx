import { ShieldCheck, User } from 'lucide-react'

type RoleToggleProps = {
  role: 'admin' | 'viewer'
  onChange: (role: 'admin' | 'viewer') => void
}

const RoleToggle = ({ role, onChange }: RoleToggleProps) => {
  return (
    <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4">
      <div className="relative">
        <button
          type="button"
          onClick={() => onChange(role === 'admin' ? 'viewer' : 'admin')}
          className={`relative inline-flex h-6 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50 sm:h-7 sm:w-14 ${
            role === 'admin'
              ? 'bg-indigo-600 dark:bg-indigo-500'
              : 'bg-slate-300 dark:bg-slate-600'
          }`}
          role="switch"
          aria-checked={role === 'admin'}
        >
          <span className="sr-only">Toggle user role</span>
          <span
            aria-hidden="true"
            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out sm:h-6 sm:w-6 ${
              role === 'admin' ? 'translate-x-6 sm:translate-x-7' : 'translate-x-0'
            }`}
          />
        </button>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2">
          {role === 'admin' ? (
            <ShieldCheck className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          ) : (
            <User className="h-4 w-4 text-slate-500 dark:text-slate-400" />
          )}
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            {role === 'admin' ? 'Admin' : 'Viewer'}
          </span>
        </div>
        <span
          className={`rounded-full px-2 py-0.5 text-xs font-semibold uppercase tracking-wide sm:px-2 sm:py-1 ${
            role === 'admin'
              ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200'
              : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          {role === 'admin' ? 'Full Access' : 'Read Only'}
        </span>
      </div>
    </div>
  )
}

export default RoleToggle
