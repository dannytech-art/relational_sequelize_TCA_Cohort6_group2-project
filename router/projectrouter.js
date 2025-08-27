const router = require ("express").Router()
const{CreateProject}= require("../controller/projectcontroller")

router.post("/projectpost/:id",CreateProject)

module.exports = router