import { useState } from 'react'
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import {serverURL} from "../App"
import axios from "axios"
import { ClipLoader } from 'react-spinners';



const ForgotPassword = () => {
    const [step, setstep] = useState(1)
    const [email, setemail] = useState("")
    const navigate = useNavigate()
    const [otp,setotp] = useState("")
    const [Newpswrd,setNewpswrd] = useState("")
    const [Confirmpswrd,setConfirmpswrd] = useState("")
    const [err,seterr] = useState("")
  const [loading,setloading] = useState(false)


    const handleSendOtp = async () =>{
      setloading(true)
      try {
         await axios.post(`${serverURL}/api/auth/send-otp`,{email},{withCredentials : true })
        setstep(2)
        seterr("")
        setloading(false)
      } catch (error) {
        console.log(error);
        seterr(error.response?.data?.message)
        setloading(false)
      }
    }
    const handleverifyOtp = async () =>{
      setloading(true)
      try {
         await axios.post(`${serverURL}/api/auth/verify-otp`,{email,otp},{withCredentials : true })
        setstep(3)
        seterr("")
        setloading(false)
      } catch (error) {
                seterr(error.response?.data?.message)
setloading(false)
      }
    }
    
    const handleresetOtp = async () =>{
      setloading(true)
      if(Newpswrd != Confirmpswrd){
        seterr("Passwords do not match");
    return;
      }
      
      try {
       await axios.post(`${serverURL}/api/auth/reset-password`,{email,Newpswrd},{withCredentials : true })
        navigate("/signin")
        seterr("")
        setloading(false)
      } catch (error) {
                        seterr(error.response?.data?.message)
setloading(false)
      }
    }
    
  return (
    <div className='flex w-full items-center justify-center min-h-screen p-4 bg-[#fff9f6]'>
<div className='bg-white rounded-xl w-full max-w-md p-8'>
    <div className='flex items-center gap-4 mb-4'>
        <IoIosArrowRoundBack size={30} className='text-[#ff4d2d] ' onClick={()=> navigate("/login")} />
         <h1 className='text-2xl font-bold text-center text-[#ff4d2d]'>Forgot Password</h1>
    </div>
   {step == 1 && 
   <div className='mt-6'>
    <div className='mb-4'>
            <label htmlFor="email" className='block text-gray-700 font-medium mb-1'>Email</label>
            <input type="email" className='w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none ' placeholder='Enter Your email' onChange={(e)=>setemail(e.target.value)} value={email}/>
          </div>
        <button   className="w-full font-semibold rounded-lg py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer" onClick={handleSendOtp} disabled = {loading}
  >{loading?<ClipLoader size={20} color='white' />: "Send OTP"}</button>
  {err && <p className="text-red-500 text-center my-2.5 ">*{err}</p>}

   </div>
   }
   {step == 2 && 
   <div className='mt-6'>
    <div className='mb-4'>
            <label htmlFor="email" className='block text-gray-700 font-medium mb-1'>OTP</label>
            <input type="text" className='w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none ' placeholder='Enter OTP' onChange={(e)=>setotp(e.target.value)} value={otp}/>
          </div>
        <button   className="w-full font-semibold rounded-lg py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer" onClick={handleverifyOtp}  disabled = {loading}
  >{loading?<ClipLoader size={20} color='white' />: "Verify"}</button>
  {err && <p className="text-red-500 text-center my-2.5 ">*{err}</p>}

   </div>
   }
    {step == 3 && 
   <div className='mt-6'>
    <div className='mb-4'>
            <label htmlFor=" New Password" className='block text-gray-700 font-medium mb-1'>New Password</label>
            <input type="password" className='w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none ' placeholder='Enter New Password' onChange={(e)=>setNewpswrd(e.target.value)} value={Newpswrd}/>
          </div>
    <div className='mb-4'>
            <label htmlFor=" Confirm Password" className='block text-gray-700 font-medium mb-1'>Confirm Password</label>
            <input type="password" className='w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none ' placeholder='Enter Confirm Password' onChange={(e)=>setConfirmpswrd(e.target.value)} value={Confirmpswrd}/>
          </div>
        <button   className="w-full font-semibold rounded-lg py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer" onClick={handleresetOtp} disabled = {loading}
  >{loading?<ClipLoader size={20} color='white'/>: "Reset Password"}</button>
  {err && <p className="text-red-500 text-center my-2.5 ">*{err}</p>}

   </div>
   }
</div>
    </div>
  )
}

export default ForgotPassword