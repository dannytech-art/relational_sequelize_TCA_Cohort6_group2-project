const router = require ("express").Router()
const{CreateProject, DeleteAllprojects}= require("../controller/projectcontroller")

router.post("/project/:id",CreateProject)
router.delete("/projects",DeleteAllprojects)
module.exports = router