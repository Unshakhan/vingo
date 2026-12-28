import { Routes,Route, Navigate } from 'react-router-dom'
import './App.css'
import Signin from './pages/Signin'
import Signup from './pages/Signup'
import Home from './pages/Home'
import ForgotPassword from './pages/ForgotPassword'
import useGetCurrentUsers from './hooks/useGetCurrentUsers'
import { useSelector } from 'react-redux'
import NotFound from './pages/NotFound'
import useGetCity from './hooks/useGetCity'
import useGetMyShop from './hooks/useGetMyShop'
import CreateEditShop from './pages/CreateEditShop'
import Additem from './pages/Additem'
import Edititem from './pages/Edititem'
import useGetShopByCity from './hooks/useGetShopByCity'
import useGetItemByCity from './hooks/useGetItemByCity'
export const serverURL = "http://localhost:3000"
function App() {
useGetCurrentUsers()
  useGetCity()
  useGetMyShop()
  useGetShopByCity()
  useGetItemByCity()
const {userData} = useSelector(state => state.user) //yahan user hmari slice ka name name he jo humne rukha tha
  return (
 <>
 <Routes>
    <Route
    path="/"
    element={userData ? <Home /> : <Navigate to="/login" replace />}
  />
<Route path="/login" element={!userData?<Signin/>:<Navigate to={"/"}/>}/>
<Route path="/signup" element={!userData?<Signup/>:<Navigate to={"/"}/>}/>
<Route path="/forgot-password" element={!userData?<ForgotPassword/>:<Navigate to={"/"}/>}/>
{/* <Route path="/login" element={userData?<Home/>:<Navigate to={"/signin"}/>}/> */}
        <Route path="*" element={<NotFound />} />
        <Route
    path="/create-edit-shop"
    element={userData ? <CreateEditShop /> : <Navigate to="/login" />}
  />
        <Route
    path="/add-item"
    element={userData ? <Additem /> : <Navigate to="/login" />}
  />
        <Route
    path="/edit-item/:itemId"
    element={userData ? <Edititem/> : <Navigate to="/login" />}
  />
 </Routes>
 </>
  )
}

export default App
