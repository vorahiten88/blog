
const { locals } = require("../app");
const blog = require("../model/blog")


exports.pageview = async(req,res) =>{
  try{
    let userid = req.userid   
    const alldata = await blog.find({ userid: userid });

    res.status(200).json({
      status: "success",
      message: "data find successful",
      data: alldata
    });
  }catch(error){
    res.status(500).json({
      status: "fail",
      message: error.message
    });
  }
}

exports.createdata = async(req,res) =>{
  try{
    let userid = req.userid
    let passdata = req.body

    passdata.userid = userid

    const data = await blog.create(passdata)

    res.status(201).json({
      status: "success",
      message: "data create successful",
      data: data
    });
  }catch(error){
    res.status(500).json({
      status: "fail",
      message: error.message
    });
  }
}

exports.deletedata = async(req,res) =>{
    try{
   
    const deleteid = req.params.deleteid
    const deletedata = await blog.findByIdAndDelete(deleteid)
    
      if(!deletedata){
      return res.status(404).json({
        status: "fail",
        message: "Blog not found"
      });
    }

    res.status(200).json({
      status: "success",
      message: "blog delete successfull",
      data: deletedata

    });
    }catch(error){
      res.status(500).json({
      status: "fail",
      message: error.message
    });

    }
    
}
exports.updatedata = async(req,res) =>{
    try{
   
    const updateid = req.params.updateid
  
    const  updatedata = await blog.findByIdAndUpdate(updateid,req.body,{ new: true })

    if(!updatedata){
   return res.status(404).json({
      status: "fail",
      message: "Blog not found"
   });
}

    res.status(200).json({
      status: "success",
      message: "data update successfull",
      data: updatedata
    });
    }catch(error){
      res.status(500).json({
      status: "fail",
      message: error.message
    });

    }
    
}

