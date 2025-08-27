
const {memberTable}= require("../models")

exports.CreateMember = async (req,res)=>{
     const data = req.body
    try {
        const newmember = await memberTable.create(data)
        return res.status(201).json({
            message: "project created sucessfully",
            data:newmember
        })
    } catch (error) {
      res.status(500).json({
        message:"internal server error",
        error:error.message
      })  
    }

}
exports.GetallMembers = async (req,res)=>{
    try {
    const getallMembers = await memberTable.findAll({include:"all project"})
      return res.status(200).json({
        message: "cearfully find below all members",
        data: getallMembers
      })
    } catch (error) {
      res.status(500).json({
        message:"internal server error",
        error:error.message
      })  
    }
}
exports.DeleteAllMembers = async (req,res)=>{
  try {
    const deleteMembers = await memberTable.destroy({ where: {} })
    return res.status(200).json({
        message: "deleted successfully",
        data: deleteMembers
      }) 
  } catch (error) {
    res.status(500).json({
        message:"internal server error",
        error:error.message
      })  
  }
}