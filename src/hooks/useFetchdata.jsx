import { fetchData } from "../services/fetchData";
import { useState, useEffect } from "react";

const useFetchdata = (url) => {
    const [apiData, setApiData] = useState([]);

    useEffect(() => {
        const loadData = async () => {
            const data = await fetchData(url);
            setApiData((prev) => {
                return [...prev, data];
            });
        };
        loadData();
    }, [url]);

    return apiData;
}

export default useFetchdata;
