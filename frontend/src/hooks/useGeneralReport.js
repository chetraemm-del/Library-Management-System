import { useState, useEffect } from "react";
import { api } from "../configs/api";

export const useGeneralReport = () => {
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.get("/report/generalReport");
                if (response.data?.success) {
                    setData(response.data.data);
                }
            } catch (error) {
                console.error("Failed to fetch dashboard report", error?.message);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []);

    return { data, isLoading };
};