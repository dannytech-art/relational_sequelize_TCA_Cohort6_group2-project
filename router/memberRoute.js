const router = require("express").Router()
const{CreateMember, GetallMembers}= require("../controller/memberscontroller")

router.post("/post",CreateMember)
router.get('/members',GetallMembers)


module.exports=router