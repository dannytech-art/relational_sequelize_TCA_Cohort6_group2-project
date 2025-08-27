const router = require("express").Router()
const{CreateMember, GetallMembers, DeleteAllMembers}= require("../controller/memberscontroller")

router.post("/members",CreateMember)
router.get('/members',GetallMembers)
router.delete('/members',DeleteAllMembers)


module.exports=router