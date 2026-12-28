import {useEffect} from 'react'
import axios from "axios"
import { serverURL } from '../App'
import { useDispatch } from 'react-redux'
import { setMyShopData} from '../redux/ownerSlice'


const useGetMyShop = () => {
    const dispatch = useDispatch()
 useEffect(() => {
   const fetchShop = async ()=>{
    try {
        const result = await axios.get(`${serverURL}/api/shop/get-my`,{withCredentials:true})
        dispatch(setMyShopData(result.data))
        console.log("iuseGetMyshop",result.data)
    
    } catch (error) {
        console.log("Error in fetching:", error );
    console.log("Backend response:", error.response?.data);
    }
    
   }
   fetchShop()
 }, [])
 
}

export default useGetMyShop