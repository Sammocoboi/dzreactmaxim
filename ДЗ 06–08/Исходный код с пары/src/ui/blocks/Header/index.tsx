import classNames from 'classnames';
import style from './style.module.css'
import { HeaderLink } from '../../components/HeaderLink';




/**
 * Шапка сайта
 */
export const Header: React.FC = () => {
    return (
        <header className={classNames(
            'flex content',
            style.header,
        )}>
            <img 
                alt="Описание"
                className={style.logo}
                src="/logo.png"
            />

            <nav className='flex gap-4'>
                <HeaderLink 
                    href='/'
                    text='Главная страница'
                />
                <HeaderLink 
                    href='/about'
                    text='О нас'
                />
            </nav>
        </header>
    );
}