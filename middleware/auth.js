const USER = require("../model/user");
const jwt = require("jsonwebtoken");

exports.authCheck = async (req, res ,next) => {
 
  try{
     
     const token = req.headers.authorization;
     console.log(token);
     if(!token) throw new Error('Attach token')
     
    const tokenverify = jwt.verify(token , "ten")
    console.log(tokenverify);

    if(!tokenverify) throw new Error ('Invalid token')
    
    

    const userVerify = await USER.findById(tokenverify.id);
    // console.log(userVerify);

    if(!userVerify) throw new Error('Invalid User')

        req.userid = userVerify._id
       
        
    next()
     
  }
  catch(error){
         res.status(500).json({
      status: "Failed",
      message: error.message
    });
  }

};