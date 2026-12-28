import {useEffect} from 'react'
import axios from "axios"
import { serverURL } from '../App'
import { useDispatch } from 'react-redux'
import { setuserData } from '../redux/userSlice'


const useGetCurrentUsers = () => {
    const dispatch = useDispatch()
 useEffect(() => {
   const fetchUser = async ()=>{
    try {
        const result = await axios.get(`${serverURL}/api/user/current`,{withCredentials:true})
        dispatch(setuserData (result.data.user))
    
    } catch (error) {
        console.log("Error in fetching:", error);
    console.log("Backend response:", error.response?.data);
    }
    
   }
   fetchUser()
 }, [])
 
}

export default useGetCurrentUsers