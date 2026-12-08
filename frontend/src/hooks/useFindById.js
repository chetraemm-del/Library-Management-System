import { useEffect, useState } from "react"
import { api } from "../configs/api"

export const useFindById = (collection, id) => {
    const [data, setData] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
        useEffect(() => {
            const fetchData = async () => {
                if (!id) {
                    setData(null)
                    setIsLoading(false)
                    return
                }

                setIsLoading(true)
                try {
                    const res = await api.get(`/${collection}/${id}`)
                    if(res.data?.success){
                        setData(res.data?.result)
                    }
                } catch (error) {
                    setData(null)
                    console.error('Failed to fetch data by id', error?.message)
                }finally{
                    setIsLoading(false)
                }
            }
            fetchData()
        },[id, collection])
    
        return {
            data,
            isLoading
        }

}