// Types of the modules the Kiro Crew dashboard provides at runtime (they are external in vite.config.ts and not installed here).
// Only what Alba uses is declared.

declare module '@kirocrew/app-sdk' {
  import type { ComponentType } from 'react'

  /** Calls to the dashboard API and to the app's own backend (paths under /apps/alba/api are proxied to it, signed). */
  export interface AppApi {
    get<T = any>(path: string): Promise<T>
    post<T = any>(path: string, body?: unknown): Promise<T>
    put<T = any>(path: string, body?: unknown): Promise<T>
    del<T = any>(path: string): Promise<T>
  }
  export function useAppApi(): AppApi

  export interface OpenChatOptions {
    agent?: string
    slotKey?: string
    message?: string
    autoSend?: boolean
  }
  export function useChatLauncher(): { openChat(opts: OpenChatOptions): void }

  export function useNotify(): (message: string) => void

  export const ChatEmbed: ComponentType<{
    slotKey: string
    agent?: string
    placeholder?: string
    frameless?: boolean
    startAtBottom?: boolean
  }>
}

declare module 'lucide-react' {
  import type { FC, SVGProps } from 'react'
  export type LucideIcon = FC<SVGProps<SVGSVGElement> & { size?: number | string; strokeWidth?: number | string }>
  // Every icon is a named export; the default export maps every icon name to its component.
  const icons: Record<string, LucideIcon>
  export default icons
  export const Archive: LucideIcon, Bell: LucideIcon, BellRing: LucideIcon, Bike: LucideIcon, Book: LucideIcon,
    Briefcase: LucideIcon, Building2: LucideIcon, Calendar: LucideIcon, Camera: LucideIcon, Car: LucideIcon, Check: LucideIcon,
    CheckSquare: LucideIcon, Cloud: LucideIcon, Code: LucideIcon, Coffee: LucideIcon, CornerDownLeft: LucideIcon,
    Dumbbell: LucideIcon, ExternalLink: LucideIcon, FileText: LucideIcon, Folder: LucideIcon, Gamepad2: LucideIcon,
    GitBranch: LucideIcon, Globe: LucideIcon, GraduationCap: LucideIcon, HardDrive: LucideIcon, Hash: LucideIcon,
    Heart: LucideIcon, Home: LucideIcon, Info: LucideIcon, Layers: LucideIcon, Leaf: LucideIcon, Lightbulb: LucideIcon,
    Mail: LucideIcon, MessageCircle: LucideIcon, Moon: LucideIcon, Music: LucideIcon, Palette: LucideIcon, Pause: LucideIcon,
    Pencil: LucideIcon, Pipette: LucideIcon, Plane: LucideIcon, Play: LucideIcon, Plug: LucideIcon, Plus: LucideIcon,
    RefreshCw: LucideIcon, Rocket: LucideIcon, RotateCcw: LucideIcon, Shield: LucideIcon, ShoppingCart: LucideIcon,
    Sparkles: LucideIcon, Star: LucideIcon, Sun: LucideIcon, Sunrise: LucideIcon, ThumbsDown: LucideIcon, ThumbsUp: LucideIcon,
    Trash2: LucideIcon, User: LucideIcon, Users: LucideIcon, Wallet: LucideIcon, Wrench: LucideIcon, X: LucideIcon
}

// Set by vite.config.ts from app.json.
declare const __ALBA_VERSION__: string

// Hooks the walkthrough recording and manual tests use to speed up or force the hen's scenes.
interface Window {
  __albaAct?: string
  __albaHenMs?: number
  __albaHold?: boolean
  __albaHunt?: boolean
  __albaRoamMs?: number
  __albaScene?: string
  __albaTeaserMs?: number
}
