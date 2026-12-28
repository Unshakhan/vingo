import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name : "user",
    initialState: {
        userData: null,
        city: null,
        state: null,
        address: null,
        shopInMyCity: [],
        itemsInMyCity:null
    }, 
    reducers : {
        setuserData :(state,action)=>{
state.userData = action.payload
        },
           setCity :(state,action)=>{
state.city = action.payload
        },
            setState :(state,action)=>{
state.state = action.payload
        },
            setAddress :(state,action)=>{
state.address = action.payload
        },
            setshopInMyCity :(state,action)=>{
state.shopInMyCity = action.payload
        },
            setitemsInMyCity :(state,action)=>{
state.itemsInMyCity = action.payload
        }
    }
})

export const {setuserData,setCity,setState,setAddress,setshopInMyCity,setitemsInMyCity} = userSlice.actions 
// createSlice ne jo setuserData action banaya tha, usko bahar export karo taake components use kar saken.
export default userSlice.reducer //reducer gaya function bunkr