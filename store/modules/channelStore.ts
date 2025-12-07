import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
interface channelState {
    channelList:Array<Object>
}
const initialState:channelState={
    channelList:[]
}
const channelStore =  createSlice({
    name:'channel',
    initialState,
    reducers:{
        setChannelList(state,action){
            state.channelList = action.payload
        }
    }
})
interface resType {
    code :number,
    [key: string]: any;
}
//封装异步请求

const {setChannelList } = channelStore.actions
const fetchChannelList = ()=>{
    return async (dispatch:any)=>{
        const res:resType = await axios.get('http://localhost:3004/posts')
        if(res.status == 200){
            console.log('res',res)
            dispatch(setChannelList(res.data))
        }
    }
}

export {fetchChannelList}

const reducer = channelStore.reducer

export default reducer