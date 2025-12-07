'use client'
import React, { useEffect } from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { inscrement,decrement,addToNum } from '@/store/modules/counterStore'
import {fetchChannelList} from '@/store/modules/channelStore'
interface countstate {
  counter:{
    count:number
  }
}
export default function index() {
  const {count} = useSelector((state:countstate)=> state.counter)
  const dispatch = useDispatch()
  const {channelList} = useSelector((state:any)=>(state.channel))
  useEffect(()=>{
    (dispatch as any)(fetchChannelList())
  },[])
  return (
    <div>
      <button onClick={()=>dispatch(inscrement())}>加</button>
      {count}
      <button onClick={()=>dispatch(decrement())}>减</button>
      <button onClick={()=>dispatch(addToNum(10))}>加10</button>
      <div>
        <ul>
          {channelList.map((i:any)=>
            <li key={i.id}>{i.title}</li>
          )}
        </ul>
      </div>
      </div>
  )
}

