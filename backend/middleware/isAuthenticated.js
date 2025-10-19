import jwt from "jsonwebtoken";

const isAuthenticated = async(req,res,next)=>{
    try {
        const token = req.cookies.token;
       if(!token){
        return res.status(401).json({message:"User Not Authenticated."})  //agr token hi nhi h
       };
       const decode = await jwt.verify(token,process.env.JWT_SECRET_KEY);//token h pr hamare 
                                                                        //security se verified nhi hai (verify kuchh return hi nhi  krega) decode kuchh nhi aa pya\
       if(!decode){
        return res.status(401).json({message :"Invalid token"});
        
       }
        req.id = decode.userId; //decode mtlb tokendata (logged in user ka hi hota hai)
                                //mtlb decode.usreId = tokenData.userId
        next();
    } catch (error) {
        console.log(error);
    }
};
export default isAuthenticated;

