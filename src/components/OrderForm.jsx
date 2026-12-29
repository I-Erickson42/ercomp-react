// src/components/OrderForm.jsx
import { useState } from "react";

export default function OrderForm() {
    const [sent, setSent] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();          // без перезавантаження сторінки
        event.currentTarget.reset();
        setSent(true);
    }

    return (
        <section className="container py-5" id="contacts">
            <h2 className="mb-4">Замовлення</h2>
            <form
                className="row g-3 col-lg-8"
                onSubmit={handleSubmit}
                onChange={() => setSent(false)}
            >
                <div className="col-md-6">
                    <label htmlFor="name" className="form-label">Ваше ім'я</label>
                    <input type="text" className="form-control" id="name" name="name" required />
                </div>
                <div className="col-md-6">
                    <label htmlFor="phone" className="form-label">Телефон</label>
                    <input type="tel" className="form-control" id="phone" name="phone" placeholder="+380" required />
                </div>
                <div className="col-12">
                    <label htmlFor="delivery-method" className="form-label">Спосіб отримання</label>
                    <select className="form-select" id="delivery-method" name="delivery-method">
                        <option>Доставка кур'єром</option>
                        <option>Самовивіз</option>
                    </select>
                </div>
                <div className="col-12">
                    <label htmlFor="comment" className="form-label">Коментар</label>
                    <textarea className="form-control" id="comment" name="comment" rows="4" placeholder="Побажання до замовлення..."></textarea>
                </div>
                {sent && (
                    <div className="col-12">
                        <div className="alert alert-success mb-0" role="status">
                            Дякуємо! Ми зв'яжемося з вами найближчим часом.
                        </div>
                    </div>
                )}
                <div className="col-12">
                    <button type="submit" className="btn btn-primary">Оформити замовлення</button>
                </div>
            </form>
        </section>
    );
}
