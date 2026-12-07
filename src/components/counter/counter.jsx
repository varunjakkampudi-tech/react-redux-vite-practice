import { useCallback, useContext, useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState } from "react";
import { counterContext } from "../../context/counterContext";
import { fetchData } from "../../services/fetchData";
import useFetchdata from "../../hooks/useFetchdata";
import { useSelector, useDispatch } from 'react-redux';
import { increment as incrementAction, decrement as decrementAction } from "../../store/counterSlice";

const expensiveValue = (count) => {
    console.log("[useMemo] expensiveValue running...");
    for (let i = 0; i < 1000000 * count ; i++) {
        // Intentionally empty: simulate synchronous work for the memo demo.
    }
    return count * 2;
}

const expensiveFunction = (count) => {
    console.log("[useCallback] expensiveFunction created...");
    for (let i = 0; i < 1000000 * count ; i++) {
        // Intentionally empty: simulate synchronous work for the callback demo.
    }
    return function () {
        console.log("Callback invoked with count:", count);
    };
}

const reducer = (state, action) => {
    switch(action.type) {
        case "increment":
            return { count: state.count + 1 };
        case "decrement":
            return { count: state.count - 1 };
        default:
            return state;
    }
}

const Counter = () => {
    const {count, setCount} = useContext(counterContext);
    const [id, setId] = useState(1);
    const inputElement = useRef(null);
    const url = `https://jsonplaceholder.typicode.com/todos/${id}`;
    const [apiData, setApiData] = useState([]);
    const data = useFetchdata(url);
    const [, dispatcher] = useReducer(reducer, { count: 0});
    const dispatch = useDispatch();
    const reduxCount = useSelector((state) => state.counter.count);

    const handleInputChange = () => {
        console.log(inputElement.current.value);
    }

    const testReducer = () => {
        dispatcher({ type: "increment" });
    }

    const callBackFunction = useCallback(() => {
        return expensiveFunction(count.count);
    }, [count]);

    const memoValue = useMemo(() => {
        return expensiveValue(count.count);
    }, [count]);

    const getAPIData = () => {
        setId((prev) => {
            return prev + 1;
        });
    }

    const increment = () => {
        setCount((prev) => {
            return { count: prev.count + 1 };
        });
        testReducer();
        dispatch(incrementAction());
    }

    const decrement = () => {
        setCount((prev) => {
            return { count: prev.count - 1 };
        });
        dispatch(decrementAction());
    }

    useEffect(() => {
        const loadData = async () => {
            const data = await fetchData(url);
            setApiData((prev) => {
                return [...prev, data];
            });
        };
        loadData();
    }, [url]);

    useLayoutEffect(() => {
        const height = inputElement.current.getBoundingClientRect();
        console.log(height);
    }, [count]);

    return (
    <>
        <div>
            <input type="text" ref={inputElement} onChange={handleInputChange} />
            <h1>Counter1: {count.count}</h1>
            <h1>Redux Counter: {reduxCount}</h1>
            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>decrement</button>
            <button onClick={getAPIData}>Fetch API Data</button>
            <button onClick={() => callBackFunction()()}>Run Callback</button>
            <h2>Memoized Value (count * 2): {memoValue}</h2>
            <ul>
                {apiData.map((data) => {
                    return <li key={data.id}>{data.userID} - {data.title}</li>;
                })}
            </ul>
            <h1>====================================================================</h1>
            <ul>
                {data.map((data) => {
                    return <li key={data.id}>{data.userID} - {data.title}</li>;
                })}
            </ul>
        </div>
    </>
    );
}

export default Counter;
