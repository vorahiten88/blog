const user = require("../model/user")
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

exports.pageview = async(req,res) =>{
    try{
    //  const role = req.body.role; 

 


    const alldata = await user.find();

    res.status(200).json({
      status: "success",
      message: "data find successfull",
      data: alldata
    });
    }catch(error){
      res.status(500).json({
      status: "fail",
      message: error.message
    });

    }
    
}
exports.createdata = async (req, res) => {
  try {

    let passdata = req.body;
    const password = passdata.password;

    // 🔐 Password Validation Start
    if (password.length < 8) {
      return res.status(400).json({
        status: "fail",
        message: "Password must be at least 8 characters"
      });
    }

    if (!/[A-Z]/.test(password)) {
      return res.status(400).json({
        status: "fail",
        message: "Password must contain uppercase letter"
      });
    }

    if (!/[a-z]/.test(password)) {
      return res.status(400).json({
        status: "fail",
        message: "Password must contain lowercase letter"
      });
    }

    if (!/[0-9]/.test(password)) {
      return res.status(400).json({
        status: "fail",
        message: "Password must contain number"
      });
    }
    // 🔐 Password Validation End

    // 🔒 Hash password
    passdata.password = await bcrypt.hash(password, 10);

    const data = await user.create(passdata);

    res.status(201).json({
      status: "success",
      message: "data create successful",
      data: data
    });

  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message
    });
  }
};
exports.login = async (req, res) => {
  try {
    const passdata = req.body;

    if (!passdata.password) {
      throw new Error("Password is required");
    }

    const emailVerify = await user.findOne({
      $or: [
        { name: passdata.name },
        { email: passdata.email },
        
      ]
    });

    if (!emailVerify) {
      throw new Error("Invalid email or name");
    }

    if (!emailVerify.password) {
      throw new Error("Password not found in database");
    }

    const passVerify = await bcrypt.compare(
      passdata.password,
      emailVerify.password
    );

    if (!passVerify) {
      throw new Error("Invalid password");
    }
    const token = jwt.sign({id : emailVerify._id},'ten')

    res.status(200).json({
      status: "success",
      message: "Login user Success",
      
      data: emailVerify,token
    });

  } catch (error) {
    res.status(500).json({
      status: "failed",
      message: error.message
    });
  }
};



