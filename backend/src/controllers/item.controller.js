import uploadOnCloudinary from "../config/claudinary.js";
import Item from "../models/item.model.js";
import shop from "../models/shop.model.js";

export const addItem = async (req,res) => {
    try {
        const {name,category,foodType,price} = req.body
        let image;
        if(req.file){
            image = await uploadOnCloudinary(req.file.path)
        }
        const Shop = await shop.findOne({owner:req.userId})
        if(!Shop){
            return res.status(400).json({message:"shop not found"})
        }
        const item = await Item.create({ name, category, foodType, price, image, shop: Shop._id })
        Shop.items.push(item._id)
        await Shop.save()
        await Shop.populate({
            path: "items",
            options:{sort:{updateAt:-1}}
        }) //+++++++++++I CHANGE THIS LINE
        return res.status(201).json(Shop)
       } catch (error) {
        return res.status(500).json({message:`Add Item error ${error}`})
    }
}

export const editItem = async (req,res) => {
    try {
        const itemId = req.params.itemId
         const {name,category,foodType,price} = req.body
        let image;
        if(req.file){
            image = await uploadOnCloudinary(req.file.path)
        }
        const item = await Item.findByIdAndUpdate(itemId,{
            name,category,foodType,price,image
        },{new:true})
        if(!item){
           return res.status(400).json({message:"Item not found"})
        }
        const Shop = await shop.findOne({ owner: req.userId }).populate({
            path: "items",
            options:{sort:{updateAt:-1}}
        })
          return res.status(200).json(Shop)

    } catch (error) {
                return res.status(500).json({message:`Edit Item error ${error}`})
    }
}
export const getItemById = async (req, res) => {
    try {
        const itemId = req.params.itemId
        const item = await Item.findById(itemId)
        if (!item) {
          return res.status(400).json({message: "item not found"})  
        }
        return res.status(200).json(item)
    } catch (error) {
          return res.status(500).json({message:`Get Item error ${error}`})
    }
}
export const deleteItem = async (req,res) => {
    try {
        const itemId = req.params.itemId
        const item = await Item.findByIdAndDelete(itemId)
        if (!item) {
            return res.status(400).json({message:"item not found"})
        }
        const Shop = await shop.findOne({ owner: req.userId })
        Shop.items = Shop.items.filter(i => i !== item._id)
        await Shop.save()
        await Shop.populate({
            path: "items",
            options:{sort:{updateAt:-1}}
        })
        return res.status(200).json(Shop)
    } catch (error) {
        return res.status(500).json({message:`Delete item error ${error}`})
    }
}
export const getItemByCity = async (req,res) => {
    try {
        const { city } = req.params
        if (!city) {
            return res.status(400).json({ message: "city not found" }  
              )
        }
         const Shops = await shop.find({ city: { $regex: new RegExp(`^${city}$`, "i") } }).populate("items")
                if (!Shops) {
                    return res.status(400).json({message:"Shops not found"})
        }
        const ShopsIds = Shops.map((shop)=>shop._id)
        const items = await Item.find({shop:{$in:ShopsIds}})
                return res.status(200).json(Shops)
    } catch (error) {
          return res.status(500).json({message:`Get items By City error ${error.message}`})
    }
}