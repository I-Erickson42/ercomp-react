// src/components/Hero.jsx
export default function Hero() {
    return (
        <section className="hero container py-5 my-md-4" id="hero">
            <div className="col-lg-8">
                <p className="hero-eyebrow text-uppercase text-body-secondary small mb-2">Комп'ютерний магазин</p>
                <h1 className="hero-title fw-bold mb-3">Потужні комп'ютери для роботи та ігор</h1>
                <p className="hero-text lead text-body-secondary mb-4">
                    Збираємо ПК під ваші потреби з перевірених комплектуючих і надаємо гарантію на кожну збірку.
                </p>
                <a className="btn btn-primary btn-lg" href="#catalog">Обрати комп'ютер</a>
            </div>
        </section>
    );
}
