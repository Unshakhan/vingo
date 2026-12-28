import { useState} from "react";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import {useNavigate} from 'react-router-dom'
import axios from 'axios'
import { serverURL } from "../App";
import{auth} from "../../firebase.js"
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useDispatch } from "react-redux";
import { setuserData } from "../redux/userSlice.js";
import { ClipLoader } from "react-spinners";




const Signin = () => {
    const primaryColor = "#ff4d2d";
    const bgColor = "#ff9f6";
    const borderColor = "#ddd";
    const [showPassword,setshowPassword]= useState(false)
    const navigate = useNavigate()
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")
    const [err,seterr] = useState("")
    const dispatch = useDispatch()
  const [loading,setloading] = useState(false)


    const handleSignin= async ()=>{
      setloading(true)
  try {
    const result = await axios.post(`${serverURL}/api/auth/login`,{email,password},{withCredentials:true})
    dispatch(setuserData(result.data.user))
    seterr("")
        navigate("/")
  } catch (error) {
  seterr(error.response?.data?.message)
  } finally {
       setloading(false)
  }
}


const handleGoogleAuth = async ()=>{
try {
  const provider = new GoogleAuthProvider()
  const result = await signInWithPopup(auth,provider)
  console.log(result)
  const data = await axios.post(`${serverURL}/api/auth/google-auth`,{
    email: result.user.email,
  }, { withCredentials: true })
  dispatch(setuserData(data.data.user));
  seterr("")
      navigate("/");
} catch (error) {
  console.error("Google Auth Error in SignIn:", error.code, error.message);
  seterr(error.message);
}
}
  return (
    <div className='min-h-screen w-full flex items-center justify-center p-4' style={{backgroundColor:bgColor}}>
        <div className={`bg-white rounded-xl shadow-lg w-full max-w-md p-8 border`} style={{border: `1px solid ${borderColor}`}}>
          <h1 className={`text-3xl font-bold mb-2`} style ={{color:primaryColor}}>Vingo</h1>
          <p className='text-gray-600 mb-8'> SignIn to your account to get started with delicious food deliveries</p>

         
          {/* email */}
          <div className='mb-4'>
            <label htmlFor="email" className='block text-gray-700 font-medium mb-1'>Email</label>
            <input type="email" className='w-full border rounded-lg px-3 py-2 focus:outline-none ' placeholder='Enter Your email'  style={{border: `1px solid ${borderColor}`}} onChange={(e)=>setemail(e.target.value)} value={email}/>
          </div>
        
          {/* password */}
          <div className='mb-4'>
            <label htmlFor="password" className='block text-gray-700 font-medium mb-1'>password</label>
            <div className="relative">
            <input type={`${showPassword?"text":"password"}`} className='w-full border rounded-lg px-3 py-2 focus:outline-none ' placeholder='Enter Your password'  style={{border: `1px solid ${borderColor}`}} onChange={(e)=>setpassword(e.target.value)} value={password}/>
        
            <button className="absolute right-3 top-3.5 text-gray-500 cursor-pointer" onClick={()=>setshowPassword(prev=>!prev)}>{!showPassword?<FaEye />:<FaEyeSlash />
}</button>
    </div>
          </div>
         <div className="text-right mb-4 text-[#ff4d2d] font-medium hover:cursor-pointer" onClick={()=>navigate("/forgot-password")}>Forgot Password</div>
                  <button   className="w-full font-semibold rounded-lg py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer" onClick={handleSignin} disabled ={loading}
  >{loading?<ClipLoader size={20} color='white'/>: "Sign In"}</button>
{err && <p className="text-red-500 text-center my-2.5 ">*{err}</p>}

  <button className="w-full mt-4 flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 border-gray-400 hover:bg-gray-100 cursor-pointer" onClick={handleGoogleAuth} >
    <FcGoogle  size={20}/>
<span>Signin with Google</span>
  </button>
  <p className="text-center mt-6 cursor-pointer" onClick={()=>navigate("/signup")}>  Dont have an account? <span className="text-[#ff4d2d]">SignUp</span></p>
        </div>
    </div>
  )
}

export default Signin