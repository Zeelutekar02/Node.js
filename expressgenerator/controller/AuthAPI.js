const USER = require('../model/Multer')
const bcrypt = require('bcrypt')

// GET---DATA
exports.viewPage = async (req, res) =>{

    try{
        const allData = await USER.find()
        res.status(200).json({
            status : 'success',
            message : 'data get success',
            data : allData
        })
    }
    catch (error){
        res.status(404).json({
            status : 'Fail',
            message : error.message,
        })
    }
}

// POST---DATA
exports.dataCreate = async(req, res) =>{

    try {
        const data = req.body
        data.password = await bcrypt.hash(data.password, 10)
        data.profile = req.file.filename
        const user = await USER.create(data)
        res.status(201).json({
            status : 'success',
            message : 'data create success',
            data : user
        })

    } catch (error) {
        res.status(404).json({
            status : 'Fail',
            message : error.message,
        })
    }
}

// DELETE---DATA
exports.deleteData = async(req, res) =>{
    try {
        const deleteId = req.params.id
        const user = await USER.findByIdAndDelete(deleteId)
        res.status(200).json({
            status : "Success",
            message : "Data Delete Success",
            data : user
        })
    } catch (error) {
        res.status(404).json({
            status : "Fail",
            message : error.message,
        })
    }
}

// UPDATE---DATA
exports.updateData = async(req, res) =>{
    try {
        const data = req.body
        const editId = req.params.id
        const updateUser = await USER.findByIdAndUpdate(editId, {$set : data}, {new : true})
        res.status(200).json({
            status : "Success",
            message : "Data Update Success",
            data : updateUser
        })
    } catch (error) {
        res.status(400).json({
            status : "Fail",
            message : error.message,
        })
    }
}

exports.loginUser = async(req, res) =>{

    try {
        const data = req.body
        const emailUSER = await USER.findOne({email : data.email})
        if(!emailUSER) throw new Error("Invalid Email")

            const pass = await bcrypt.compare(data.password, emailUSER.password)
            if(!pass) throw new Error("Invalid Password")
                res.status(200).json({
                    status : "Success",
                    message : "Login Success",
                    data : emailUSER
                })
    } catch (error) {
        res.status(404).json({
            status : "Fail",
            message : error.message,
        })        
    }
}