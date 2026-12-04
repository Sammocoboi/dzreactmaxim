import { useEffect, useState } from 'react'
import { Button } from '../../../components/Button'
import style from '../style.module.css'

const tips = [
    'Возьмите еду и запас факелов, прежде чем спускаться в пещеру.',
    'Запишите координаты базы, если отправляетесь далеко от дома.',
    'Оставьте запас инструментов и еды в сундуке рядом с кроватью.',
]
const storageKey = 'minecraft-survival-tip-v1'

function getSavedTipIndex() {
    try {
        const savedIndex = Number(window.localStorage.getItem(storageKey) ?? 0)
        if (Number.isInteger(savedIndex) && savedIndex >= 0 && savedIndex < tips.length) {
            return savedIndex
        }
    } catch {
        // Браузер может запретить доступ к хранилищу.
    }
    return 0
}

export function InfoTab() {
    const [tipIndex, setTipIndex] = useState(getSavedTipIndex)

    useEffect(() => {
        try {
            window.localStorage.setItem(storageKey, String(tipIndex))
        } catch {
            // Переключение подсказок доступно и без сохранения.
        }
    }, [tipIndex])

    return (
        <>
            <h2>Информация</h2>
            <p>
                Этот учебный сайт о Minecraft. В режиме выживания игроки добывают ресурсы
                и обустраивают базу, а в творческом режиме могут сразу заняться строительством.
            </p>

            <div className={style.tip}>
                <h3>Подсказка по выживанию</h3>
                <p aria-live="polite">{tips[tipIndex]}</p>
                <Button
                    type="button"
                    label="Следующая подсказка"
                    onClick={() => setTipIndex((index) => (index + 1) % tips.length)}
                />
            </div>
        </>
    )
}
