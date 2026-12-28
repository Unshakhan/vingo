import Nav from './Nav'
import { useSelector } from 'react-redux'
import { FaUtensils } from "react-icons/fa";
import {useNavigate } from 'react-router-dom';
import { FaPen } from "react-icons/fa6";
import OwneritemCards from './OwneritemCards';


const OwnerDashboard = () => {
  const navigate = useNavigate()
  const { MyShopData } = useSelector(state => state.owner)
  
  return (
    <div className='min-h-screen w-full bg-[#fff9f6] flex flex-col items-center  pt-[130px] md:pt-[90px]'>
      <Nav />
      {!MyShopData &&
        <div className='flex justify-center items-center p-5  sm:p-6 '>
        <div className='w-full max-w-md bg-white shadow-lg rounded-2xl p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300'>
          <div className='flex flex-col items-center text-center'>
            <FaUtensils className='text-[#ff4d2d] w-16 h-16 mt-12 sm:h-20 mb-4'/>
            <h2 className='text-xl sm:text-2xl font-bold text-gray-800 mb-2'>Add Your Restaurant </h2>
            <p className='text-gray-600 mb-4 text-sm sm:text-base'>Join our fod delivery platform and reach thousands of hungry customers everyday.</p>
            <button className='bg-[#ff4d2d] text-white px-5 sm:px-6 py-2 rounded-full font-medium shadow-md hover:bg-orange-600 transition-colors duration-200' onClick={()=>navigate("/create-edit-shop")}>Get Started</button>
          </div>
</div>
      </div>}
      {MyShopData && 
        <div className='w-full flex flex-col items-center gap-6 px-4 mt-6 sm:px-6'>
          <h1 className='text-2xl sm:text-3xl text-gray-900 flex items-center text-center'>  <FaUtensils className='text-[#ff4d2d] w-14 h-16'/>Welcome to {MyShopData.name}</h1>
          <div className='bg-white shadow-lg rounded-xl overflow-hidden border border-orange-100 hover:shadow-2xl transition-all duration-300 w-full max-w-3xl relative'>
            <div className='absolute top-4 right-4 bg-[#ff4d2d] text-white p-2 rounded-full shadow-md hover:bg-orange-600 transition-colors cursor-pointer' onClick={()=>{navigate("/create-edit-shop")}}>
       <FaPen size={20} />
            </div>
            <img src={MyShopData.image} alt={MyShopData.name} className='w-full h-48 sm:h-64 object-cover' />
            <div className='p-4 sm:p-6'>
            <h1 className='text-xl sm:text-2xl font-bold text-gray-800 mb-2'>{MyShopData.name}</h1>
            <p className='text-gray-500'>{MyShopData.city},{MyShopData.state}</p>
            <p  className='text-gray-500 mb-4'>{MyShopData.address}</p>
          </div>
          </div>
          {MyShopData.items.length == 0 && 
            <div className='flex justify-center items-center p-5  sm:p-6 '>
        <div className='w-full max-w-md bg-white shadow-lg rounded-2xl p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300'>
          <div className='flex flex-col items-center text-center'>
            <FaUtensils className='text-[#ff4d2d] w-16 h-16 mt-12 sm:h-20 mb-4'/>
            <h2 className='text-xl sm:text-2xl font-bold text-gray-800 mb-2'>Add Your Food Item </h2>
            <p className='text-gray-600 mb-4 text-sm sm:text-base'>Share your delicious creations with our customers by adding them to the menu.</p>
            <button className='bg-[#ff4d2d] text-white px-5 sm:px-6 py-2 rounded-full font-medium shadow-md hover:bg-orange-600 transition-colors duration-200' onClick={()=>navigate("/add-item")}>Add Food</button>
          </div>
</div>
            </div>}
          {MyShopData.items.length > 0 && <div className='flex flex-col items-center gap-4 w-full max-w-3xl'>
            {MyShopData.items.map((item) => (
              <OwneritemCards data={item} key={item._id} />
            ))}
          </div> }
      </div>
      }
    </div>
  )
}

export default OwnerDashboard