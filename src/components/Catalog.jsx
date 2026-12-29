// src/components/Catalog.jsx
import { useState } from "react";
import Card from "./Card";
import { products } from "../data/products";

export default function Catalog({ onBuy }) {
    const [query, setQuery] = useState("");

    // Відфільтрований масив обчислюється з наявних даних, а не зберігається у стані
    const text = query.trim().toLowerCase();
    const found = products.filter((item) =>
        item.title.toLowerCase().includes(text)
    );

    return (
        <section className="container py-5" id="catalog">
            <h2 className="mb-4">Наш каталог</h2>

            <div className="row mb-2">
                <div className="col-12 col-md-6 col-lg-4">
                    <label htmlFor="search" className="form-label">Пошук за назвою</label>
                    <input
                        id="search"
                        className="form-control"
                        type="search"
                        placeholder="Наприклад, ноутбук"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                    />
                </div>
            </div>

            <p className="found text-body-secondary mb-4">
                Знайдено товарів: {found.length}
            </p>

            {found.length === 0 && (
                <p className="alert alert-light border">
                    За запитом «{query}» нічого не знайдено. Спробуйте іншу назву.
                </p>
            )}

            <div className="row g-4">
                {found.map((item) => (
                    <div className="col-12 col-md-6 col-lg-4" key={item.id}>
                        <Card {...item} onBuy={onBuy} />
                    </div>
                ))}
            </div>
        </section>
    );
}
