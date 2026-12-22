import { NavLink } from 'react-router'

import { primaryNav } from '@/lib/navigation'
import { cn } from '@/lib/utils'

import { sidebarItemClasses } from './sidebarStyles'

/** Vertical list of primary links, used by the desktop sidebar and the mobile menu. */
export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Primary" className="flex flex-col gap-1">
      {primaryNav.map(({ label, to, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          onClick={onNavigate}
          className={({ isActive }) => cn(sidebarItemClasses(isActive), isActive && 'relative')}
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <span className="absolute top-2 bottom-2 left-0 w-1 rounded-full bg-metal" aria-hidden="true" />
              )}
              <Icon
                className={cn('size-5 transition-colors', isActive ? 'text-primary' : 'group-hover/nav:text-foreground')}
                aria-hidden="true"
              />
              {label}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
