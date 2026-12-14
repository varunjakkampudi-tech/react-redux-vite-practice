import { useCallback, useContext, useLayoutEffect, useMemo, useReducer, useRef, useState } from "react";
import { localCounterReducer } from "./localCounterReducer";
import { counterContext } from "../../context/counterContext";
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

const Counter = () => {
    const {count, setCount} = useContext(counterContext);
    const [id, setId] = useState(1);
    const [lastCallbackCount, setLastCallbackCount] = useState(null);
    const inputElement = useRef(null);
    const [attempt, setAttempt] = useState(0);
    const { status, todo } = useFetchdata(id, attempt);
    const [localCount, dispatchLocal] = useReducer(localCounterReducer, 0);
    const dispatch = useDispatch();
    const reduxCount = useSelector((state) => state.counter.count);

    const runCallback = useCallback(() => {
        setLastCallbackCount(count.count);
    }, [count.count]);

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
        dispatchLocal({ type: "increment" });
        dispatch(incrementAction());
    }

    const decrement = () => {
        setCount((prev) => {
            return { count: prev.count - 1 };
        });
        dispatchLocal({ type: "decrement" });
        dispatch(decrementAction());
    }

    useLayoutEffect(() => {
        const height = inputElement.current.getBoundingClientRect();
        console.log(height);
    }, [count]);

    return (
    <>
        <div>
            <label>
                Ref measurement practice{" "}
                <input type="text" ref={inputElement} />
            </label>
            <h1>Counter1: {count.count}</h1>
            <h1>Redux Counter: {reduxCount}</h1>
            <p style={{ fontSize: "2em", fontWeight: "bold", marginBlock: "0.67em" }}>
                Local reducer counter: {localCount}
            </p>
            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>decrement</button>
            <button onClick={getAPIData}>Fetch API Data</button>
            <button type="button" onClick={runCallback}>Run Callback</button>
            <p role="status" aria-label="Callback result">
                {lastCallbackCount === null ? "" : `Callback ran with Context count ${lastCallbackCount}.`}
            </p>
            <h2>Memoized Value (count * 2): {memoValue}</h2>
            <section aria-label="Sample todo">
                <p role="status">
                    {status === "loading" ? "Loading sample todo..." :
                        status === "success" ? `User ${todo.userId}: ${todo.title} (${todo.completed ? "Complete" : "Incomplete"})` : ""}
                </p>
                <div role="alert">
                    {status === "error" && <p>Could not load the sample todo.</p>}
                </div>
                <button type="button" onClick={() => setAttempt((value) => value + 1)}>
                    Reload current todo
                </button>
            </section>
        </div>
    </>
    );
}

export default Counter;
