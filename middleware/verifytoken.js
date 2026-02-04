import jwt from 'jsonwebtoken'
export function verifyToken(req,res,next)
{
    //token Verification logic
 //1.get tokn from req
let signedToken=req.cookies.token;
if(!signedToken){
    return res.status(401).json({message:"Please login first"})

}
 //2. verify the token
 let decodedToken = jwt.verify(signedToken,'abcdef')
 console.log("decoded token:",decodedToken)
 next()
}