import { useEffect, useState } from "react";
import { fetchData } from "../services/fetchData.js";

const TODO_TIMEOUT_MS = 10_000;

export default function useFetchdata(id, attempt) {
    const [result, setResult] = useState(null);

    useEffect(() => {
        const controller = new AbortController();
        const { signal } = controller;
        const deadline = setTimeout(() => {
            controller.abort();
            setResult({ id, attempt, status: "error" });
        }, TODO_TIMEOUT_MS);

        async function load() {
            try {
                const url = `https://jsonplaceholder.typicode.com/todos/${id}`;
                const todo = await fetchData(url, { expectedId: id, signal });
                if (!signal.aborted) {
                    setResult({ id, attempt, status: "success", todo });
                }
            } catch {
                if (!signal.aborted) {
                    setResult({ id, attempt, status: "error" });
                }
            } finally {
                clearTimeout(deadline);
            }
        }

        void load();
        return () => {
            clearTimeout(deadline);
            controller.abort();
        };
    }, [id, attempt]);

    return result?.id === id && result.attempt === attempt
        ? result
        : { status: "loading" };
}
