import { Link } from 'react-router';
import style from './style.module.css'
import type { Props } from './types';





/**
 * Компонент «Ссылка меню»
 */
export const HeaderLink: React.FC<Props> = ({
    href,
    text,
}) => {
    return (
        <Link 
            className={style.component}
            to={href}
        >
            {text}
        </Link>
    );
}