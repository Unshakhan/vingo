import {useEffect} from 'react'
import axios from "axios"
import { serverURL } from '../App'
import { useDispatch, useSelector } from 'react-redux'
import { setitemsInMyCity } from '../redux/userSlice'


const useGetItemByCity = () => {
    const dispatch = useDispatch()
    const {city}=useSelector(state=>state.user)
    useEffect(() => {
         if (!city) return;

   const fetchItems = async () => {
    try {
        const result = await axios.get(`${serverURL}/api/item/get-by-city/${city}`,{withCredentials:true})
        dispatch(setitemsInMyCity(result.data))
        console.log("line num 17",result.data)
    
    } catch (error) {
        console.log("Error in fetching:", error);
    console.log("Backend response:", error.response?.data);
    }
    
   }
   fetchItems()
 },[city])
 
}

export default useGetItemByCity