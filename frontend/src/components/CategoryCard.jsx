
const CategoryCard = ({name,image}) => {
  return (
    <div className="w-[120px] h-[120px] md:w-[180px] md:h-[180px] rounded-2xl border-2 border-[#ff4d2d] mt-4 shrink-0 overflow-hidden bg-white shadow-md shadow-orange-200 hover:shadow-xl hover:shadow-orange-300/70 hover:-translate-y-1 transition-all duration-300 relative">
      <img src={image} alt="no img" className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300" />
      <div className="absolute bottom-0 w-full left-0 bg-[#ffffff96] bg-opacity-95 px-3 py-1 rounded-t-xl text-center shadow text-sm font-medium text-gray-800 backdrop-blur">
        {name}
      </div>
    </div>
  )
}

export default CategoryCard