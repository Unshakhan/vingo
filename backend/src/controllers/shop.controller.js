import uploadOnCloudinary from "../config/claudinary.js";
import shop from "../models/shop.model.js";

export const createAndEditShop = async(req,res)=>{
    try {
    let Shop;
    const {name,city,state,address} = req.body
    let image;
    if (req.file) {
        console.log("Here is the file:", req.file)
        image = await uploadOnCloudinary(req.file.path)
    }
     
    let previous_Shop = await shop.findOne({ owner: req.userId }) // req.userid ====> ye wo id lakr dega jo login ya signup krte time mongodb ki generate hui
    //currently logged-in user ki koi shop pehle se database mein saved hai ya nahi or shop me store krega
    if(!previous_Shop){
     Shop = await shop.create({name,city,state,address,image,owner: req.userId})
    }
   else {
    const updateData = {
        name,
        city,
        state,
        address,
        owner: req.userId
    };

    if (image !== undefined) {
        updateData.image = image;
    }

    Shop = await shop.findByIdAndUpdate(
        previous_Shop._id,
        updateData,
        { new: true }
    );
}
    await Shop.populate("owner items") //owner k undr jo id save hay uski help se user ki sari detail lao
    
    return res.status(201).json(Shop)
} catch (error) {
    
     console.error("CREATE SHOP ERROR:", error.stack || error)

   return res.status(500).json({
        message: `create shop error ${error}`
    })
}
}

export const getMyShop = async (req,res) => {
    try {
        console.log("Logged-in user ID:", req.userId)
        const getshop = await shop.findOne({ owner: req.userId }).populate("owner").populate({
            path: "items",
            options:{sort:{updateAt:-1}}
        })
        if (!getshop) {
             return res.status(404).json({
        message: "Shop not found"
    })
        }
        return res.status(200).json(getshop)
    } catch (error) {
            return res.status(500).json({message:`get my shop error ${error.message}`})

    }
}

export const getShopByCity = async (req, res) => {
    try {
        console.log("this is line num 72 ",req)
        const {city} = req.params
        const Shops = await shop.find({ city: { $regex: new RegExp(`^${city}$`, "i") } }).populate("items")
        if (!Shops) {
            return res.status(400).json({message:"Shops not found"})
        }
        return res.status(200).json(Shops)
    } catch (error) {
        return res.status(500).json({ message: `Get Shop by City error ${error.message}` })
    }
}