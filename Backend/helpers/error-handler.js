const errorHandler = (err, req , res, next)=>{
    let statusCode = 500
    let errorMessage = 'Server Error'

    console.error("ERROR DETAILS:", err);
    if(err.name === 'ValidationError'){
        const errors = Object.values(err.errors).map(el=>{
            return {
                path: el.path,
                message: el.message
            }
        })
        statusCode = 400
        errorMessage = errors
    }

    if(err.code && err.code === 11000){
        const field = Object.keys(err.keyValue)[0]
        statusCode = 400
        errorMessage = `Duplicate field value entered for field: ${field}`
    }
    if(process.env.NODE_ENV === 'development'){
        res.status(statusCode).json({
            success: false,
            name: err.name,
            error: errorMessage,
            stack: err.stack
        })
    }else{
        res.status(statusCode).json({
            success: false,
            error: errorMessage
        })
    }
}
module.exports = errorHandler