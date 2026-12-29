// src/components/Footer.jsx
export default function Footer() {
    return (
        <footer className="site-footer bg-dark text-white mt-4 pt-5 pb-3">
            <div className="container">
                <div className="row g-4">
                    <div className="col-12 col-lg-6">
                        <h2 className="footer-title h5">I.ErComp</h2>
                        <p className="mb-0">Збірка та продаж комп'ютерів і комплектуючих. Гарантія на кожну збірку.</p>
                    </div>
                    <div className="col-6 col-lg-3">
                        <h2 className="footer-title h5">Розділи</h2>
                        <ul className="list-unstyled mb-0">
                            <li><a className="link-light" href="#catalog">Каталог</a></li>
                            <li><a className="link-light" href="#delivery">Доставка</a></li>
                            <li><a className="link-light" href="#contacts">Замовлення</a></li>
                        </ul>
                    </div>
                    <div className="col-6 col-lg-3">
                        <h2 className="footer-title h5">Контакти</h2>
                        <p className="mb-1">Щодня з 9:00 до 20:00</p>
                        <p className="mb-0">Доставка по місту</p>
                    </div>
                </div>
                <p className="footer-copy small border-top border-secondary mt-4 pt-3 mb-0">I.ErComp &copy; 2026</p>
            </div>
        </footer>
    );
}
