import { Main } from "../../blocks/Main";
import { Button } from "../../components/Button";





/**
 * Главная страница
 */
export const MainPage: React.FC = () => {
    return (
        <main>
            <Button
                label='Тестовый текст'
                size='large'
            />
            <Button
                label='Тестовый текст'
                size='large'
                disabled
            />

            <Button
                label='Тестовый текст'
                mode='secondary'
            />

            <Button
                label='Тестовый текст'
                mode='secondary'
                size='small'
            />

            <Main />
        </main>
    );
}