import { FaPen, FaTrashAlt } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import { serverURL } from '../App'
import { useDispatch } from 'react-redux'
import { setMyShopData } from '../redux/ownerSlice'
import axios from "axios";


const OwneritemCards = ({ data }) => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
const handleDeleteItem = async() => {
    try {
        const result = await axios.get(`${serverURL}/api/item/delete/${data._id}`, { withCredentials: true })
        dispatch(setMyShopData(result.data)) 
    } catch (error) {
        console.log("Error message:", error.message)
    console.log("Response status:", error.response?.status)
    console.log("Response data:", error.response?.data)
    }
  }
    return (
      <div className='flex bg-white rounded-lg shadow-md overflow-hidden border border-[#ff4d2d] w-full max-w-2xl'>
          <div className='w-36 h-full flex-shrink-0 bg-gray-50'>
              <img src={data.image} alt="" className='w-full h-full object-cover'/>
          </div>
          <div className='flex flex-col justify-between p-3 flex-1'>
              <div>
                  <h2 className='text-base font-semibold text-[#ff4d2d]'>{data.name}</h2> 
                  <p><span className='font-medium text-gray-70'>Category:</span> {data.category}</p>
                  <p><span className='font-medium text-gray-70'>Food Type:</span> {data.foodType}</p>
                 
              </div>
              <div className='flex items-center justify-between'>
                  <div className='font-medium text-gray-70'>Price:<span className='text-[#ff4d2d] font-bold'>{data.price}</span></div>
                  <div className='flex items-center gap-2'>
                      <div className='p-2 rounded-full hover:bg-[#ff4d2d]/20 text-[#ff4d2d]' onClick={()=>navigate(`/edit-item/${data._id}`)}><FaPen size={16} /></div>
                      <div className='p-2 rounded-full hover:bg-[#ff4d2d]/20 text-[#ff4d2d]' onClick={handleDeleteItem}><FaTrashAlt size={16} /></div>
                  </div>
              </div>
          </div>
    </div>
  )
}

export default OwneritemCards