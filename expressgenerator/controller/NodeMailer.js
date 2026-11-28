const USER = require('../model/NodeMailer')
const bcrypt = require('bcrypt')
const nodemailer = require("nodemailer")


// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: 'process.env.MAIL_USER',
    pass: process.env.MAIL_PASSWORD,
  },
});

const sendMail = async(mail) =>{

    try {
  const info = await transporter.sendMail({
    from: 'process.env.MAIL_USER', // sender address
    to: mail, // list of recipients
    subject: "Hello", // subject line
    text: "Hello world?", // plain text body
    html: "<b>Hello world?</b>", // HTML body
  });

  console.log("Message sent: %s", info.messageId);
  // Preview URL is only available when using an Ethereal test account
  console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
} catch (err) {
  console.error("Error while sending mail:", err);
}
}

exports.viewpage = async(req,res)=>{
    try {
        const allData = await USER.find()
        res.status(200).json({
            status : 'success',
            message : 'data get success',
            data : allData
        })
    } catch (error) {
        res.status(404).json({
            status : 'Fail',
            message : error.message,
        })
    }
}

exports.createData = async(req,res)=>{
try{
      const data = req.body
      console.log("====");      
    data.password = await bcrypt.hash(data.password,10)
    data.profile = req.file.filename
    const user = await USER.create(data)
    sendMail(user.email)
    res.status(201).json({
        status : 'success',
        massage : 'Data Create Success',
        data : user,        
    })
} catch(error){
        res.status(404).json({
            status : 'Fail',
            message : error.message,
        })
    }
}

exports.deleteData = async (req,res) =>{
    try {
        const deleteid = req.params.id
        console.log("Delete ID:", deleteid);
        const user = await USER.findByIdAndDelete(deleteid)
        res.status(200).json({
            status : 'success',
            message : 'Data Delete Success',
            data : user
        })
    } catch (error) {
        res.status(404).json({
            status : 'Fail',
            message : error.message
        })        
    }
}

exports.updateData = async(req,res)=>{
    try {
        const data = req.body
        const editid = req.params.id
        const updateUser = await USER.findByIdAndUpdate(editid,{$set:data},{new : true})
        res.status(200).json({
            status:'success',
            message : 'data update success',
            data : updateUser
        }) 
    } catch (error) {
       res.status(404).json({
            status:'Fail',
            message : error.message,
        }) 
    }
}