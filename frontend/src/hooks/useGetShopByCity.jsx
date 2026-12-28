import {useEffect} from 'react'
import axios from "axios"
import { serverURL } from '../App'
import { useDispatch, useSelector } from 'react-redux'
import { setshopInMyCity } from '../redux/userSlice'


const useGetShopByCity = () => {
    const dispatch = useDispatch()
    const {city}=useSelector(state=>state.user)
    useEffect(() => {
         if (!city) return;

   const fetchShops = async () => {
    try {
        const result = await axios.get(`${serverURL}/api/shop/get-by-city/${city}`,{withCredentials:true})
        dispatch(setshopInMyCity(result.data))
        console.log("line num 17",result.data)
    
    } catch (error) {
        console.log("Error in fetching:", error);
    console.log("Backend response:", error.response?.data);
    }
    
   }
   fetchShops()
 },[city])
 
}

export default useGetShopByCity