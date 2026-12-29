// src/components/Header.jsx
export default function Header({ count }) {
    return (
        <header>
            <nav className="navbar navbar-expand-md bg-white border-bottom">
                <div className="container">
                    <a className="navbar-brand" href={import.meta.env.BASE_URL}>I.ErComp</a>

                    {/* Кошик поза меню, щоб лічильник було видно і на вузькому екрані */}
                    <button
                        type="button"
                        className="cart btn btn-primary btn-sm order-md-last ms-auto ms-md-3 me-2 me-md-0"
                    >
                        Кошик: {count}
                    </button>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#menu"
                        aria-controls="menu"
                        aria-expanded="false"
                        aria-label="Відкрити меню"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="menu">
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item"><a className="nav-link" href="#catalog">Каталог</a></li>
                            <li className="nav-item"><a className="nav-link" href="#delivery">Доставка</a></li>
                            <li className="nav-item"><a className="nav-link" href="#contacts">Контакти</a></li>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
}
