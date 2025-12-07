import { createSlice } from "@reduxjs/toolkit";
interface CounterState {
  count: number
}
const initialState : CounterState = {
    count:0
}
const counterStore =  createSlice({
    //模块名字
    name:'counter',
    //初始化state
    initialState,
    //修改数据方法 同步方法
    reducers:{
        inscrement(state){
            state.count++
        },
        decrement(state){
            state.count--
        },
        addToNum(state,action){
            console.log('action',action)
            state.count += action.payload
        }
    }
})

//解构出来actioncreate函数
const { inscrement,decrement,addToNum} = counterStore.actions

//获取reducer
const reducer = counterStore.reducer

//以按需导出的方式导出actionCreater
export {inscrement,decrement,addToNum}
//默认导出reducer
export default reducer