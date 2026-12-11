import { useEffect, useState } from "react";
import { fetchData } from "../services/fetchData.js";

const TODO_TIMEOUT_MS = 10_000;

export default function useFetchdata(url, attempt) {
    const [result, setResult] = useState(null);

    useEffect(() => {
        const controller = new AbortController();
        const { signal } = controller;
        const deadline = setTimeout(() => {
            controller.abort();
            setResult({ url, attempt, status: "error" });
        }, TODO_TIMEOUT_MS);

        async function load() {
            try {
                const todo = await fetchData(url, { signal });
                if (!signal.aborted) {
                    setResult({ url, attempt, status: "success", todo });
                }
            } catch {
                if (!signal.aborted) {
                    setResult({ url, attempt, status: "error" });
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
    }, [url, attempt]);

    return result?.url === url && result.attempt === attempt
        ? result
        : { status: "loading" };
}
