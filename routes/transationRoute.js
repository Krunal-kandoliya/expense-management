const express=require('express')
const { addtransation, getalltransation, edittransation, deletetransation } = require('../controllers/transationctrl')

const router=express.Router()

router.post('/add-transation',addtransation)

router.post('/get-transation',getalltransation)

router.post('/edit-transation',edittransation)

router.post('/delete-transation',deletetransation)

module.exports=router