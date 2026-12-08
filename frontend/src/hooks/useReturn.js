import { useCallback, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../configs/api";

export const useReturn = () => {
  const [isLoading, setIsLoading] = useState(false);

  const returnBook = useCallback(async (id) => {
    try {
      setIsLoading(true);
      const res = await api.patch(`/borrowing/${id}/return`);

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
    returnBook,
    isLoading,
  };
};
