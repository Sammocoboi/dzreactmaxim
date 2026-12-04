import type { ComponentPropsWithoutRef } from "react";





export type Props = 
    & ComponentPropsWithoutRef<'button'>
    & {
        /**
         * Текст
         */
        label: string;

        /**
         * Режим
         */
        mode?: 'primary' | 'secondary';

        /**
         * Размер
         */
        size?: 'large' | 'medium' | 'small';
    }