import mongoose from "mongoose"

 const user = new mongoose.Schema({
fullname:{
    type : String,
    required : true,
},
email:{
    type : String,
    required : true,
    unique:true
},
password:{
    type : String,
},
mobile:{
    type : String,
    required : true,
},
role:{
    type : String,
    required : true,
    enum:["user","owner","deliveryboy"]
},resetOTP:{
   type: String 
},isOTPverify:{
    type:Boolean,
    default:false
},OTPexpire:{
    type:Date
}
},{
    timestamps : true
})

const User = mongoose.model("User",user)
export default User