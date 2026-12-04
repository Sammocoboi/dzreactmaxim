import classNames from 'classnames'
import { HeaderLink } from '../../components/HeaderLink'
import style from './style.module.css'

export function Header() {
    return (
        <header className={classNames('content', style.header)}>
            <img alt="Minecraft" className={style.logo} src="/logo.png" />

            <nav className={style.navigation} aria-label="Главное меню">
                <HeaderLink href="/" text="Главная страница" />
                <HeaderLink href="/about" text="О нас" />
            </nav>
        </header>
    )
}
