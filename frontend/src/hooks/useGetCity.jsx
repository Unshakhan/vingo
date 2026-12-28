import {useEffect} from 'react'
import axios from "axios"
import { serverURL } from '../App'
import { useDispatch, useSelector } from 'react-redux'
import { setCity, setState,setuserData,setAddress } from '../redux/userSlice'


const useGetCity = () => {
    const dispatch = useDispatch()
    const {userData} = useSelector(state => state.user)
    const ApiKey = import.meta.env.VITE_GEOAPIKEY
useEffect(()=>{
navigator.geolocation.getCurrentPosition(async(position)=>{
const latitude = position.coords.latitude
const longitude = position.coords.longitude
const result = await axios.get(`https://api.geoapify.com/v1/geocode/reverse?lat=${latitude}&lon=${longitude}&format=json&apiKey=${ApiKey}`)
    dispatch(setCity(result?.data?.results[0].city))
    // console.log("line 18 of usegetcity",result?.data?.results[0].city)
    dispatch(setAddress(result?.data?.results[0].address_line2 || result?.data?.results[0].address_line1))
    dispatch(setState(result?.data?.results[0].state))
    console.log(result?.data?.results[0].state)
    console.log(result.data)
})
},[userData])
 
}

export default useGetCity