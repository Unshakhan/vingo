import { createSlice } from "@reduxjs/toolkit";

const ownerSlice = createSlice({
    name : "owner",
    initialState: {
        MyShopData: null
    }, 
    reducers : {
        setMyShopData :(state,action)=>{
state.MyShopData = action.payload
        }
    }
})

export const { setMyShopData } = ownerSlice.actions 
//state === initialstate and ownerSlice.actions k undr reducer function jata hay aese ownerSlice.actions.setmyshopdata
// createSlice ne jo setMyShopData action banaya tha, usko bahar export karo taake components use kar saken.
export default ownerSlice.reducer //reducer gaya function bunkr