const {ProjectTable}= require("../models")

exports.CreateProject = async (req,res)=>{
    console.log("tfidr");
    
  const {id}=req.params
  const data = req.body
  data.memberId=id
  console.log(data)
 try {
    const newproject = await ProjectTable.create(data)
    return res.status(201).json({
        message:"new project sucessfully created",
        data:newproject
    })
 } catch (error) {
    res.status(500).json({
        message:"interal server error",
        error:error.message
    })
 }
}
exports.DeleteAllprojects = async (req,res)=>{
  try {
    const deleteprojects = await ProjectTable.destroy({ where: {} })
    return res.status(200).json({
        message: "deleted successfully",
        data: deleteprojects
      }) 
  } catch (error) {
    res.status(500).json({
        message:"internal server error",
        error:error.message
      })  
  }
}