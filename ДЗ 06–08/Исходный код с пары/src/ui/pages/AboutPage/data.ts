import { ContactsTab } from './tabs/ContactsTab'
import { HistoryTab } from './tabs/HistoryTab'
import { InfoTab } from './tabs/InfoTab'
import type { TabData } from './types'

export const tabs: TabData[] = [
    { type: 'info', label: 'Информация', Panel: InfoTab },
    { type: 'history', label: 'История', Panel: HistoryTab },
    { type: 'contacts', label: 'Контакты', Panel: ContactsTab },
]
