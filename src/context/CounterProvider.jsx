import { useState } from "react";
import { counterContext } from "./counterContext";

const CounterProvider = ({ children }) => {
    const [count, setCount] = useState({"count": 100});

    return (
        <counterContext.Provider value={{count, setCount}}>
            {children}
        </counterContext.Provider>
    );    
}

export default CounterProvider;
