import { useEffect, useState } from "react";
import { fetchData } from "../services/fetchData.js";

export default function useFetchdata(url, attempt) {
    const [result, setResult] = useState(null);

    useEffect(() => {
        const controller = new AbortController();
        const { signal } = controller;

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
            }
        }

        void load();
        return () => controller.abort();
    }, [url, attempt]);

    return result?.url === url && result.attempt === attempt
        ? result
        : { status: "loading" };
}
