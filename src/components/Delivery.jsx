// src/components/Delivery.jsx
const zones = [
    { id: 1, area: "Центр", time: "до 1 години", price: "безкоштовно" },
    { id: 2, area: "Спальні райони", time: "до 2 годин", price: "150 грн" },
    { id: 3, area: "Передмістя", time: "до 4 годин", price: "300 грн" },
];

export default function Delivery() {
    return (
        <section className="container py-5" id="delivery">
            <h2 className="mb-4">Умови доставки</h2>
            <div className="table-responsive">
                <table className="table table-bordered bg-white mb-0">
                    <thead className="table-light">
                        <tr>
                            <th scope="col">Район</th>
                            <th scope="col">Час</th>
                            <th scope="col">Вартість</th>
                        </tr>
                    </thead>
                    <tbody>
                        {zones.map((zone) => (
                            <tr key={zone.id}>
                                <td>{zone.area}</td>
                                <td>{zone.time}</td>
                                <td>{zone.price}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
