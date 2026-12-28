import mongoose, { trusted } from "mongoose"

const itemSchema = new mongoose.Schema({
     name:{
        type : String , 
        required : true
    },
    image:{
        type : String , 
        required : true
    },
     shop:{
            type : mongoose.Schema.Types.ObjectId, 
            ref : "shop"
        },
        category:{
            type : String,
            enum:[
                "Snacks",
                "Main Course",
                "Desserts",
                "Pizza",
                "Burgers",
                "Sandwiches",
                "Northern Pakistan",
                "Chinese",
                "Fast food",
                "Others"
            ],
            required : true
        },
        price : {
            type : Number,
            min:0,
            required : true
        },
        foodType :{
            type : String,
            enum : ["Veg" , "Non Veg"],
            required : true
        }
},{timestamps : true})

const Item = mongoose.model("Item",itemSchema)
export default Item