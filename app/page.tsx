"use client"
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import store from '@/store'
import { Provider } from "react-redux";
import Main from '@/app/components/Main'
interface ListItem {
  id: number;
  title: string;
}
function useReq(){
  const [list,setList] = useState<ListItem[]>([])
  useEffect(()=>{
    async function getList(){
      const res = await axios.get('http://localhost:3004/posts')
      setList(res.data)
    }
    getList()
  },[])
  return {
    list,
    setList
  }
}

export default function page() {
  return (
    <Provider store={store}>
      <div>
        this is list
      </div>
      <Main></Main>
    </Provider>
  )
}
