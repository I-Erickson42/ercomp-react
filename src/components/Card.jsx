// src/components/Card.jsx
export default function Card({ title, text, price, image, onBuy }) {
    return (
        <article className="card h-100">
            <img
                className="card-img-top h-auto"
                src={image}
                alt={title}
                width="800"
                height="800"
                loading="lazy"
            />
            <div className="card-body d-flex flex-column">
                <h3 className="card-title h5">{title}</h3>
                <p className="card-text text-body-secondary">{text}</p>
                <p className="card-price fs-5 fw-bold mt-auto mb-3">
                    {price.toLocaleString("uk-UA")} грн
                </p>
                <button type="button" className="btn btn-primary" onClick={onBuy}>
                    Купити
                </button>
            </div>
        </article>
    );
}
