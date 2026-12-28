import { useRef, useState,useEffect  } from 'react'
import Nav from './Nav'
import { categories } from '../category.js'
import CategoryCard from './CategoryCard'
import { FaCircleChevronLeft, FaCircleChevronRight } from 'react-icons/fa6'
import { useSelector } from 'react-redux'

const UserDashboard = () => {
  const {city,shopInMyCity,itemsInMyCity} = useSelector(state=>state.user)
  const cateScrollRef = useRef()
  const shopScrollRef = useRef()
  const [showLeftButton,setshowLeftButton] = useState(false)
  const [showRightButton, setshowRightButton] = useState(false)
  const [showLeftShopButton,setshowLeftShopButton] = useState(false)
  const [showRightShopButton, setshowRightShopButton] = useState(false)
  const ShowButton = (ref,setshowLeftButton,setshowRightButton) => {
    const element = ref.current
    if (element) {
      setshowLeftButton(element.scrollLeft > 0)
      setshowRightButton(element.scrollLeft+element.clientWidth<element.scrollWidth)
      console.log("client Width",element.clientWidth)
      console.log("scroll Left",element.scrollLeft)
      console.log("scroll Width",element.scrollWidth)
    }
  }
  const scrollHandler = (ref, direction) => {
    if (ref.current) {
      ref.current.scrollBy({
        left: direction=="left"?-200:200,
        behavior:"smooth"
      })
    }
  }

  useEffect(() => {
    if (cateScrollRef.current) {
      ShowButton(cateScrollRef, setshowLeftButton, setshowRightButton)
              ShowButton(shopScrollRef,setshowLeftShopButton,setshowRightShopButton)
      cateScrollRef.current.addEventListener("scroll", () => {
        ShowButton(cateScrollRef,setshowLeftButton,setshowRightButton)
      })
        shopScrollRef.current.addEventListener("scroll", () => {
              ShowButton(shopScrollRef,setshowLeftShopButton,setshowRightShopButton)
      })
    }
    return () => {
      cateScrollRef.current.removeEventListener("scroll", () => {
        ShowButton(cateScrollRef, setshowLeftButton, setshowRightButton)
      })
      shopScrollRef.current.removeEventListener("scroll", () => {
              ShowButton(shopScrollRef,setshowLeftShopButton,setshowRightShopButton)
      })
    }
  }, [categories])
  
  return (
    <div className='w-screen min-h-screen flex flex-col gap-5 items-center overflow-y-auto pt-[130px] md:pt-[90px]'><Nav />
      <div className='w-full max-w-6xl flex flex-col gap-5 items-start p-[10px]'>
        <h1 className='text-gray-800 text-2xl sm:text-3xl 
        '>Inspiration for your first Order</h1>
        <div className='w-full relative'>
          {showLeftButton &&  <button className='absolute left-0 top-1/2 -translate-y-1/2 bg-[#ff4d2d] text-white p-2 rounded-full shadow-lg hover:bg-[#e64528] text-white p-2 rounded-full hover:bg-[#e64528] z-10' onClick={()=>scrollHandler(cateScrollRef,"left")}>
<FaCircleChevronLeft/>
          </button>}
          <div className='w-full flex overflow-x-auto gap-4 pb-4' ref={cateScrollRef}> {categories.map((cate,index) => {
            return <CategoryCard name={cate.category} image={cate.image} key={index}/>
          })}</div>
          {showRightButton &&  <button className='absolute right-0 top-1/2 -translate-y-1/2 bg-[#ff4d2d] text-white p-2 rounded-full shadow-lg hover:bg-[#e64528] text-white p-2 rounded-full  hover:bg-[#e64528] z-10' onClick={()=>scrollHandler(cateScrollRef,"right")}>
<FaCircleChevronRight/>
          </button>}
        </div>

      </div>
      <div className='w-full max-w-6xl flex flex-col gap-5 items-start p-[10px]'>
           <h1 className='text-gray-800 text-2xl sm:text-3xl 
        '>Best Shop In {city} </h1>
   <div className='w-full relative'>
          {showLeftShopButton &&  <button className='absolute left-0 top-1/2 -translate-y-1/2 bg-[#ff4d2d] text-white p-2 rounded-full shadow-lg hover:bg-[#e64528] text-white p-2 rounded-full hover:bg-[#e64528] z-10' onClick={()=>scrollHandler(shopScrollRef,"left")}>
<FaCircleChevronLeft/>
          </button>}



          <div className='w-full flex overflow-x-auto gap-4 pb-4' ref={shopScrollRef}> {(shopInMyCity ?? []).map((shop, index) => (
    <CategoryCard
        name={shop.name}
        image={shop.image}
        key={shop._id ?? index}
    />
))}</div>
          {showRightShopButton &&  <button className='absolute right-0 top-1/2 -translate-y-1/2 bg-[#ff4d2d] text-white p-2 rounded-full shadow-lg hover:bg-[#e64528] text-white p-2 rounded-full  hover:bg-[#e64528] z-10' onClick={()=>scrollHandler(shopScrollRef,"right")}>
<FaCircleChevronRight/>
          </button>}
        </div>

    
      </div>
      <div className='w-full max-w-6xl flex flex-col gap-5 items-start p-[10px]'>
<h1 className='text-gray-800 text-2xl sm:text-3xl'>Suggested Food Items </h1>
      </div>
    </div>
  )
}

export default UserDashboard