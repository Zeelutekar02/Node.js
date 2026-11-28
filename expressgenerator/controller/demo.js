// const USER = require('../model/demo')

// exports.viewPage = async (req, res) =>{

//     const allData = await USER.find()

//     res.render('demo', {allData})
// }

// exports.dataCreate = async(req, res) =>{
//     const data = req.body

//     await USER.create(data)
//     res.redirect('/')
// }

const USER = require('../model/demo')
exports.viewPage = async (req, res) => {

    const allData = await USER.find()
    res.render('demo', { allData, editData:null})
}

exports.dataCreate = async (req, res) => {
    const data = req.body

    if(data.id != '')
    {
        await USER.findByIdAndUpdate(data.id , {$set : data})
    }
    else
    {
        await USER.create(data)
    } 
    res.redirect('/')
}


exports.deleteData = async(req , res) => {
    const deleteId = req.params.id
    console.log(deleteId)
   await USER.findByIdAndDelete(deleteId)
    res.redirect('/')
}



exports.updateDAta = async(req , res) => {
    const editId = req.params.id
    const editData = await USER.findById(editId)
    const allData = await USER.find()
    res.render('demo' , {editData , allData})

}
