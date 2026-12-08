import { useCallback, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../configs/api";

export const useBorrowing = () => {
  const [isLoading, setIsLoading] = useState(false);

  const addBorrowing = useCallback(async (data) => {
    try {
      setIsLoading(true);
      const res = await api.post("/borrowing", data);
      if (res.data?.success) {
        return res.data;
      }
      return null;
    } catch (error) {
      const message = error?.response?.data?.message || error?.response?.data?.error || "Server Error";
      toast.error(message);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getBorrowing = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await api.get("/borrowing");
      if (res.data?.success) {
        return res.data;
      }
      return null;
    } catch (error) {
      const message = error?.response?.data?.message || error?.response?.data?.error || "Server Error";
      toast.error(message);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    addBorrowing,
    getBorrowing,
    isLoading,
  };
};