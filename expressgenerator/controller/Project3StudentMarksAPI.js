const USER = require('../model/Project3StudentMarksAPI')

// GET---DATA
exports.viewPage = async(req, res) =>{

    try {
        // Multiple-Array Ke Liye
        // const allData = await USER.find().populate(['student_name' , 'key' , 'key'])

        // Single Value Ke Liye
        // const allData = await USER.find().populate('StudentName')
        const allData = await USER.aggregate([
            {
                $lookup : {
                    from : "Project2studentapis", //database collection name
                    localField : "StudentName",
                    foreignField : "_id",
                    as : "StudentInfo"
                }
            },
            // {
            //     $unwind : '$StudentInfo'
            // },
            {
                $addFields : {
                    Sum : {
                        $sum : ['$Subject1', '$Subject2', '$Subject3']
                    }
                }
            },
            {
                $lookup : {
                    from : "Project2studentapis", //database collection name
                    localField : "StudentName",
                    foreignField : "_id",
                    as : "StudentInformation"
                }
            },
            // {
            //     $unwind : '$StudentInformation'
            // },
            {
                $addFields : {
                    Min : {
                        $min : ['$Subject1', 'Subject2', 'Subject3']
                    },
                    Max : {
                        $max : ['$Subject1', '$Subject2', '$Subject3']
                    }
                    
                }
            }
        ])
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
exports.dataCreate = async(req, res)  =>{

    try {
        const data = req.body
        const user = await USER.create(data)
        res.status(201).json({
            status : "Success",
            message : "Data Create Success",
            data : user
        })
    } catch (error) {
        res.status(400).json({
            status : "Fail",
            message : error.message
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
            message : error.message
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
            message : error.message
        })
    }
}