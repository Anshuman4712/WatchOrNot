import { Bookmark, Compass, House, Info, type LucideIcon } from 'lucide-react'

export interface NavItem {
  label: string
  to: string
  icon: LucideIcon
}

/** Primary navigation shown in the sidebar, mobile menu and footer. */
export const primaryNav: NavItem[] = [
  { label: 'Home', to: '/', icon: House },
  { label: 'Explore', to: '/explore', icon: Compass },
  { label: 'Watchlist', to: '/watchlist', icon: Bookmark },
  { label: 'About', to: '/about', icon: Info },
]
