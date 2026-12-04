import classNames from 'classnames';
import style from './style.module.css'
import type { Props } from './types';





/**
 * Компонент «Кнопка»
 */
export const Button: React.FC<Props> = ({
    label = 'Кнопка',
    mode = 'primary',
    size = 'medium',
    ...props
}) => {
    return (
        <button
            className={classNames(
                style.component,
                style[mode],
                style[size],
            )}
            {...props}
        >
            {label}
        </button>
    );
}