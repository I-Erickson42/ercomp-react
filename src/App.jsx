// src/App.jsx
import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Catalog from "./components/Catalog";
import Delivery from "./components/Delivery";
import OrderForm from "./components/OrderForm";
import Footer from "./components/Footer";

export default function App() {
    // Лічильник потрібен і шапці (показ), і каталогу (збільшення),
    // тому стан живе в їхньому спільному предку
    const [count, setCount] = useState(0);

    function addToCart() {
        setCount(count + 1);
    }

    return (
        <>
            <Header count={count} />
            <main>
                <Hero />
                <Catalog onBuy={addToCart} />
                <Delivery />
                <OrderForm />
            </main>
            <Footer />
        </>
    );
}
