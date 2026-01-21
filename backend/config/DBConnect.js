const mongoose = require('mongoose')


const DBConnect = async()=>{
    await mongoose.connect(process.env.DB_URL)
    .then(()=>{console.log("database connected sucessfully")})
    .catch(()=>{console.log("error connecting database")})
}

module.exports=DBConnect;