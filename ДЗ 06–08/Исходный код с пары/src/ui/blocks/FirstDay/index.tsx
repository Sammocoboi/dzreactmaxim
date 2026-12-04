import style from './style.module.css'

export function FirstDay() {
    return (
        <section className={style.section} aria-labelledby="first-day-title">
            <h2 id="first-day-title">Первый день в Minecraft</h2>
            <p>Три шага, которые помогут подготовиться к первой ночи в режиме выживания.</p>

            <ol className={style.steps}>
                <li>
                    <strong>Соберите древесину</strong>
                    <p>Сделайте доски и верстак. На нём можно собрать первые инструменты.</p>
                </li>
                <li>
                    <strong>Сделайте кирку</strong>
                    <p>Начните с деревянной кирки, чтобы добыть булыжник для каменных инструментов.</p>
                </li>
                <li>
                    <strong>Постройте укрытие</strong>
                    <p>До заката соберите стены и крышу, а внутри поставьте факелы.</p>
                </li>
            </ol>
        </section>
    )
}
