const Schema = require('../model/SchemaValidation')

// GET---DATA
exports.viewPage = async(req, res)=>{

    try {
        const allData = await Schema.find()
        res.status(200).json({
            status : "Success",
            message : "Data Get Success",
            data : allData
        })
    } catch (error) {
        res.status(404).json({
            status : "Fail",
            message : error.message,
        })
    }
}

// POST---DATA
exports.dataCreate = async(req, res) =>{
    
    try {
        const data = req.body
        const user = await Schema.create(data)
        res.status(201).json({
            status : "Success",
            message : "Data Create Success",
            data : user
        })
    } catch (error) {
        res.status(404).json({
            status : "Fail",
            message : error.message,
        })  
    }
}

// DELETE---DATA
exports.deleteData = async(req, res) =>{
    try {
        const deleteId = req.params.id
        const user = await Schema.findByIdAndDelete(deleteId)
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
        const updateUser = await Schema.findByIdAndUpdate(editId, {$set : data}, {new : true})
        res.status(200).json({
            status : "success",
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