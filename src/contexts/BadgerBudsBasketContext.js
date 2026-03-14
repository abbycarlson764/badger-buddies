import { createContext } from "react";

const BadgerBudsBasketContext = createContext({ basket: [], setBasket: () => {} });

export default BadgerBudsBasketContext;
