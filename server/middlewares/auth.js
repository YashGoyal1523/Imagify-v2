import jwt from 'jsonwebtoken'

// Authentication middleware: Verify JWT token and extract user ID
const userAuth=async(req,res,next)=>{
    // Get token from request headers
    const {token}= req.headers

    // Check if token exists
    if(!token){
        return res.json({success:false,message:'Not Authorized,Login again'})
    }
    try{
        // Verify and decode JWT token
        const tokenDecode=jwt.verify(token,process.env.JWT_SECRET)

        // Extract user ID from token and attach to request
        if(tokenDecode.id){
            req.userId=tokenDecode.id
        }
        else{
            return res.json({success:false,message:'Not Authorized,Login again'})
        }
        // Continue to next middleware/route handler
        next()
    }

    catch(e){
        res.json({success:false,message:e.message})
    }

}

export default userAuth