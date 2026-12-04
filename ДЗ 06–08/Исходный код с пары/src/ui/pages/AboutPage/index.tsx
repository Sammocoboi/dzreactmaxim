import { useState, type KeyboardEvent } from 'react'
import { Button } from '../../components/Button'
import { tabs } from './data'
import style from './style.module.css'
import type { Tabs } from './types'

export function AboutPage() {
    const [activeTab, setActiveTab] = useState<Tabs>('info')

    function handleTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
        const currentIndex = tabs.findIndex(({ type }) => type === activeTab)
        let nextIndex: number

        switch (event.key) {
            case 'ArrowRight':
                nextIndex = (currentIndex + 1) % tabs.length
                break
            case 'ArrowLeft':
                nextIndex = (currentIndex + tabs.length - 1) % tabs.length
                break
            case 'Home':
                nextIndex = 0
                break
            case 'End':
                nextIndex = tabs.length - 1
                break
            default:
                return
        }

        event.preventDefault()
        setActiveTab(tabs[nextIndex].type)
        event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[nextIndex]?.focus()
    }

    return (
        <main className="content page">
            <h1 className={style.title}>О нас</h1>

            <div className={style.tabs} role="tablist" aria-label="Разделы страницы" onKeyDown={handleTabKeyDown}>
                {tabs.map(({ type, label }) => (
                    <Button
                        key={type}
                        id={`about-tab-${type}`}
                        role="tab"
                        type="button"
                        label={label}
                        mode={activeTab === type ? 'primary' : 'secondary'}
                        aria-selected={activeTab === type}
                        aria-controls={`about-panel-${type}`}
                        tabIndex={activeTab === type ? 0 : -1}
                        onClick={() => setActiveTab(type)}
                    />
                ))}
            </div>

            {tabs.map(({ type, Panel }) => (
                <section
                    key={type}
                    id={`about-panel-${type}`}
                    className={style.panel}
                    role="tabpanel"
                    aria-labelledby={`about-tab-${type}`}
                    hidden={activeTab !== type}
                    tabIndex={0}
                >
                    <Panel />
                </section>
            ))}
        </main>
    )
}
