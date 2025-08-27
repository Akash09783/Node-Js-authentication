import jwt from "jsonwebtoken";

const userAuth = async (req,res,next)=>{
const {token} = req.cookies;
if(!token){
    return res.json({succes:false,message:"Not authorized login again"})
}
try {
    const tokenDecoded =jwt.verify(token,process.env.JWT_SECRET);
    if(tokenDecoded.id){
        req.userId = tokenDecoded.id;
    }else{
        return res.json({success:false,message:"Not authorized login again"})
    }
    next();
} catch (error) {
    return res.json({success:false,message:error.message})
}
}

export default userAuth;