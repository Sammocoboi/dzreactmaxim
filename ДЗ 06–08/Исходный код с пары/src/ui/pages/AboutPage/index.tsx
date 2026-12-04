import { useEffect, useState } from "react";
import type { Tabs } from "./types";
import { Button } from "../../components/Button";
import { tabs } from "./data";





/**
 * Страница «О нас»
 */
export const AboutPage: React.FC = () => {
    const [
        tab, setTab
    ] = useState<Tabs>('info');
    const [
        status, setStatus
    ] = useState<string>('не определён');

    const [
        test, setTest
    ] = useState<string>('тест');



    useEffect(() => {
        setStatus('страница загружена');
    }, []);

    useEffect(() => {
        setStatus(`изменился статус на «${tab}»`);
    }, [
        tab,
    ]);



    return (
        <main>
            <h1>О нас</h1>

            <p>Статус: {status}, {test}</p>

            <input
                onChange={(e) => setTest(e.target.value)}
                onKeyDown={(e) => {
                    if(e.code === 'Enter') setStatus('Отправка данных')
                }}
                value={test}
                type="text"
            />

            <div className="flex gap-4">
                {tabs.map((data) => (
                    <Button
                        label={data.lable}
                        mode={tab === data.type ? 'primary' : 'secondary'}
                        onClick={() => setTab(data.type)}
                    />
                ))}
            </div>

            <div>
                {tab === 'info' && (
                    <h2>Информация</h2>
                )}

                {tab === 'history' && (
                    <h2>История</h2>
                )}

                {tab === 'contacts' && (
                    <h2>Контакты</h2>
                )}
            </div>
        </main>
    );
}