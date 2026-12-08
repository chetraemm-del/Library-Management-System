import { useCurrent } from '../hooks/auth/useCurrent'
import { Navigate } from 'react-router-dom'
function AuthRedirect({children}) {
    const {data, isLoading} = useCurrent()
    if(isLoading){
            return (
                <div className='flex min-h-screen h-full justify-center items-center'>
                    <span className="loading loading-ring loading-xl"></span>
                </div>
            )
    }

    if(data && isLoading == false){
            if(data?.role === 'admin' || data?.role === "super"){
                return <Navigate to="/" />
            }else if(data?.role === "librarian"){
                return <Navigate to="/librarian/borrowing" />
            }else{
                return <Navigate to="/aunthorization" />
            }
    }else{
        return children
    }
}

export default AuthRedirect