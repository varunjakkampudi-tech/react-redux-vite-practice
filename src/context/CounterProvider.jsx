import { createContext } from "react";
import { useState } from "react";

export const counterContext = createContext();

const CounterProvider = ({ children }) => {
    const [count, setCount] = useState({"count": 100});

    return (
        <counterContext.Provider value={{count, setCount}}>
            {children}
        </counterContext.Provider>
    );    
}

export default CounterProvider;
