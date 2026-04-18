const jwt=require('jsonwebtoken');

const authMiddleware=(req,res,next)=>{
    const token=req.cookies.token;
    if(!token){
        return res.status(401).json({error:'Unauthorized'});
    }
    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        if(decoded.role!=='artist'){
            return res.status(403).json({error:'Forbidden'});
        }
        req.user=decoded;
        next();
    }catch(error){
        return res.status(401).json({error:'Unauthorized'});
    }
};
const userauthMiddleware=(req,res,next)=>{
    const token=req.cookies.token;
    if(!token){
        return res.status(401).json({error:'Unauthorized'});
    }
    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        if(decoded.role!=='artist' && decoded.role!=='user'){
            return res.status(403).json({error:'Forbidden'});
        }
        req.user=decoded;
        next();
    }catch(error){
        return res.status(401).json({error:'Unauthorized'});
    }

}
module.exports={authMiddleware,userauthMiddleware};