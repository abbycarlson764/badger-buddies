import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";

import BadgerBudsNavbar from "./nav/BadgerBudsNavbar";
import BadgerBudsDataContext from "../contexts/BadgerBudsDataContext";
import BadgerBudsBasketContext from "../contexts/BadgerBudsBasketContext";

export default function BadgerBuds() {

    const [buds, setBuds] = useState([]);
    const [basket, setBasket] = useState(() => {
        try { return JSON.parse(localStorage.getItem('badger-buds-favorites') || '[]'); }
        catch { return []; }
    });

    useEffect(() => {
        localStorage.setItem('badger-buds-favorites', JSON.stringify(basket));
    }, [basket]);

    useEffect(() => {
        fetch('https://cs571.org/rest/s25/hw5/buds', {
            headers: {
                "X-CS571-ID": import.meta.env.VITE_CS571_ID
            }
        })
            .then(res => res.json())
            .then(cats => {
                setBuds(cats)
            })
    }, []);

    console.log(buds)

    return <div>
        <BadgerBudsNavbar />
        <div style={{ margin: "1rem" }}>
            <BadgerBudsDataContext.Provider value={buds}>
                <BadgerBudsBasketContext.Provider value={{ basket, setBasket }}>
                    <Outlet />
                </BadgerBudsBasketContext.Provider>
            </BadgerBudsDataContext.Provider>
        </div>
    </div>
}