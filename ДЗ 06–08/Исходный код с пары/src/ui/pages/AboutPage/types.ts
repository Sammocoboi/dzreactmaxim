import type { ComponentType } from 'react'

export type Tabs = 'info' | 'history' | 'contacts'

export type TabData = {
    type: Tabs
    label: string
    Panel: ComponentType
}
