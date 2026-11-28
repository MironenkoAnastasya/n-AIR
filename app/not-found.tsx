
import Link from 'next/link';
import React from 'react';

const NotFound = () => {
    return (
        <div>
            <h1>Сторінку не знайдено</h1>
            <Link href="/" className="text-blue-500 hover:underline">
                Повернутися на головну
            </Link>
        </div>
    );
}

export default NotFound;
