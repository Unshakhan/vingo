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
import { ClipLoader } from "react-spinners"




const Signup = () => {
    const primaryColor = "#ff4d2d";
    const bgColor = "#ff9f6";
    const borderColor = "#ddd";
    const [showPassword,setshowPassword]= useState(false)
    const [role,setrole] = useState("user")
    const navigate = useNavigate()
    const [fullname, setfullname] = useState("")
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")
    const [mobile, setmobile] = useState("")
const [err,seterr] = useState("")
const [loading,setloading] = useState(false)
const dispatch = useDispatch()
  const handleSignUp = async () => {
       if (!/^\d+$/.test(mobile)) {
      seterr("Mobile number must contain only numbers");
      return;
    }
      setloading(true)
  try {
    const result = await axios.post(`${serverURL}/api/auth/signup`,{fullname,email,password,mobile,role},{withCredentials:true})
    dispatch(setuserData(result.data.user))
    seterr("")
    navigate("/")
  } catch (error) {
    seterr(error.response?.data?.message || "Signup failed")
  }finally {
    setloading(false);
  }
}

const handleGoogleAuth = async ()=>{
try {
  if(!mobile){
    seterr("Mobile number is required")
  }else{
const provider = new GoogleAuthProvider()
  const result = await signInWithPopup(auth,provider)
  console.log(`this is result`, result)
  const data = await axios.post(`${serverURL}/api/auth/google-auth`,{
    fullname : result.user.displayName,
    email: result.user.email,
    role,
    mobile
  }, { withCredentials: true })
    dispatch(setuserData(data.data.user))
    navigate("/")
  }
  
} catch (error) {
   console.error("Google Auth Error:", error.code, error.message);
  seterr(error.message);
}
}
  return (
    <div className='min-h-screen w-full flex items-center justify-center p-4' style={{backgroundColor:bgColor}}>
        <div className={`bg-white rounded-xl shadow-lg w-full max-w-md p-8 border`} style={{border: `1px solid ${borderColor}`}}>
          <h1 className={`text-3xl font-bold mb-2`} style ={{color:primaryColor}}>Vingo</h1>
          <p className='text-gray-600 mb-8'> Create your account to get started with delicious food deliveries</p>

          {/* fullname */}
          <div className='mb-4'>
            <label htmlFor="fullName" className='block text-gray-700 font-medium mb-1'>FullName</label>
            <input type="text" className='w-full border rounded-lg px-3 py-2 focus:outline-none ' placeholder='Enter Your FullName'  style={{border: `1px solid ${borderColor}`}} onChange={(e)=>setfullname(e.target.value)} value={fullname}/>
          </div>
          {/* email */}
          <div className='mb-4'>
            <label htmlFor="email" className='block text-gray-700 font-medium mb-1'>Email</label>
            <input type="email" className='w-full border rounded-lg px-3 py-2 focus:outline-none ' placeholder='Enter Your email'  style={{border: `1px solid ${borderColor}`}} onChange={(e)=>setemail(e.target.value)} value={email}/>
          </div>
          {/* mobile */}
          <div className='mb-4'>
            <label htmlFor="mobile" className='block text-gray-700 font-medium mb-1'>Mobile</label>
            <input type="string" className='w-full border rounded-lg px-3 py-2 focus:outline-none ' placeholder='Enter Your mobile'  style={{border: `1px solid ${borderColor}`}} onChange={(e)=>setmobile(e.target.value)} value={mobile}/>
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
{/*Role  */}
          <div className='mb-4'>
            <label htmlFor="role" className='block text-gray-700 font-medium mb-1'>Role</label>
            <div className="flex gap-2">
          { ["user","owner","deliveryboy"].map((r,i)=> (<button key={i} className="flex-1 border rounded-lg px-3 py-2 text-center font-medium transition-colors cursor-pointer" onClick={()=>setrole(r)} style={role === r ? {backgroundColor: primaryColor,color:"white"}: {
            border:`1px solid ${primaryColor}`,color: primaryColor
          }}>{r}</button>))}
    </div>
          </div>
                  <button   className="w-full font-semibold rounded-lg py-2 transition duration-200 bg-[#ff4d2d] text-white hover:bg-[#e64323] cursor-pointer" onClick={handleSignUp} disabled = {loading}
  >{loading?<ClipLoader size={20 } color='white'/>: "Sign Up"}</button>
{err && <p className="text-red-500 text-center my-2.5 ">*{err}</p>}

  <button className="w-full mt-4 flex items-center justify-center gap-2 border rounded-lg px-4 py-2 transition duration-200 border-gray-400 hover:bg-gray-100 cursor-pointer" onClick={handleGoogleAuth}>
    <FcGoogle  size={20}/>
<span>SignIn with Google</span>
  </button>
  <p className="text-center mt-6 cursor-pointer" onClick={()=>navigate("/login")}>  Already have an account? <span className="text-[#ff4d2d] hover:text-[#e64323]  hover:underline hover:decoration-[#e64323] cursor-pointer">SignIn</span></p>
        </div>
    </div>
  )
}

export default Signup