import jwt from "jsonwebtoken"


const isAuth = async (req,res,next) => {
    try {
        let {token} = req.cookies

        if(!token){
            return res.status(401).json({message:"Authentication required"})
        }
        const verifyToken = jwt.verify(token , process.env.JWT_SECRET)
        
        const userId = verifyToken.userId ?? verifyToken.userID;
        if(!userId){
            return res.status(401).json({message:"Invalid or expired token"})
        }
        req.userId = userId;

        next()
   

    } catch (error) {
        return res.status(401).json({message:"Invalid or expired token"})
    }
    
}

export default isAuth