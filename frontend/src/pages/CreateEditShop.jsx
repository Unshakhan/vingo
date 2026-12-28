import  { useState } from 'react'
import { IoIosArrowRoundBack } from "react-icons/io"
import { useNavigate } from 'react-router-dom'
import { FaUtensils } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { serverURL } from '../App';
import { setMyShopData } from '../redux/ownerSlice';
import axios from 'axios';
import { ClipLoader } from 'react-spinners';

const CreateEditShop = () => {
    const navigate = useNavigate()
    const { MyShopData } = useSelector(state => state.owner)
     const { city,state,address }= useSelector (state => state.user)
    const [name,setName] = useState(MyShopData?.name || "")
    const [City, setCity] = useState(MyShopData?.city || city || "" )
     const [State,setState] = useState(MyShopData?.state || state || "")
    const [Address, setAddress] = useState(MyShopData?.address || address || "")
    const [frontendImage, setfrontendImage] = useState(MyShopData?.image || null)
    const [backendImage, setbackendImage,] = useState(null)
    const [loading, setloading] = useState(false)
    const dispatch = useDispatch()
    const handleImage = (e) => {
    const file = e.target.files[0]

    if (!file) {
        console.log("No image file selected")
        return
    }

    console.log("Selected file:", file)

    setbackendImage(file)
    setfrontendImage(URL.createObjectURL(file))
}
    const handleSubmit = async (e) => {
        e.preventDefault()
        setloading(true)
        try {
            const formData = new FormData()
            formData.append("name",name)
            formData.append("city",City)
            formData.append("state",State)
            formData.append("address", Address)
            if (backendImage) {
                formData.append("image",backendImage)
            }
            const result = await axios.post(`${serverURL}/api/shop/create-edit`, formData, { withCredentials: true })
            dispatch(setMyShopData(result.data))
                    setloading(false)
        navigate("/")
        } catch (error) {
          setloading(false)
            console.log("Error message:", error.message)
    console.log("Response status:", error.response?.status)
    console.log("Response data:", error.response?.data)
        }
    }
  return (
      <div className='flex justify-center flex-col items-center p-6 bg-gradient-to-br from-orange-50 relative to-white min-h-screen'>
          <div className='absolute top-[20px] left-[20px] z-[10] mb-[10px]' onClick={()=>navigate("/")}>
              <IoIosArrowRoundBack size={35} className='text-[#ff4d2d]'/>
          </div>
          <div className='max-w-lg w-full bg-white shadow-xl rounded-2xl p-8 border border-orange-100'>
              <div className='flex flex-col items-center mb-6' >
                  <div className ='bg-orange-100 p-4 rounded-full mb-4'>
                      <FaUtensils className='text-[#ff4d2d] w-16 h-16' />
                  </div>
                  <div className='text-3xl font-extrabold text-gray-900'>
                      {MyShopData?"Edit Shop":"Add Shop"}
                  </div>
              </div>
              <form className='space-y-5' onSubmit={handleSubmit}>
                  <div>
                      <label className='block text-sm font-medium text-gray-700 mb-1'>Name</label>
                      <input type="text" placeholder='Enter Shop Name' className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500'
                          onChange={(e) => setName(e.target.value)}
                      value={name}
                      />
                  </div>
                  <div>
                      <label className='block text-sm font-medium text-gray-700 mb-1'>Shop Image</label>
                      <input type="file" accept='image/*' className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500' onChange={handleImage} />
                      {frontendImage &&<div className='mt-4'>
                        <img src= {frontendImage} className='w-full h-48 object-cover rounded-lg border' alt="" />
                        </div> 
                      }
                  </div>
                  <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                      <div>   <label className='block text-sm font-medium text-gray-700 mb-1'>City</label>
                      <input type="text" placeholder='City Name' className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500'  onChange={(e) => setCity(e.target.value)}
                      value={City}/></div>
                      <div>   <label className='block text-sm font-medium text-gray-700 mb-1'>State</label>
                      <input type="text" placeholder='State' className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500'  onChange={(e) => setState(e.target.value)}
                      value={State}/></div>
                  </div>
                  <div>
                      <label className='block text-sm font-medium text-gray-700 mb-1'>Address</label>
                      <input type="text" placeholder='Enter Shop Address' className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500'  onChange={(e) => setAddress(e.target.value)}
                      value={Address}/>
                  </div>
                  <button className='w-full bg-[#ff4d2d] text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-orange-600 hover:shadow-lg transition-all duration-200 cursor-pointer' disabled={loading}>{loading ? <ClipLoader size={20 } color='white' />:"Save" }</button>
              </form>
          </div>
    </div>
  )
}

export default CreateEditShop