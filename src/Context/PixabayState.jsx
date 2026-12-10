import React, { useEffect, useState } from 'react'
import pixabaycontext from "./PixabayContext";

const PixabayState = (props) => {
    const [image,setimagedata] = useState([]) 
    const [query,setquery] = useState("london") 
    const api_key = "59069686-62d9d9b03c74e7bb21472ac20"
    useEffect(()=>{
    const fetchdata = async ()=>{
        const api = await fetch(
            `https://pixabay.com/api/?key=${api_key}&q=${query}&image_type=photo&pretty=true`
        )
        const data = await api.json()   
        setimagedata(data.hits)
    }
    fetchdata()
    },[query])

    const fetchimg = async (cat)=>{
           const api = await fetch(
            `https://pixabay.com/api/?key=${api_key}&category=${cat}&image_type=photo&pretty=true`
        )
        const data = await api.json()   
        setimagedata(data.hits)
    }
  return (
    <pixabaycontext.Provider value={{image,fetchimg,setquery}}>
        {props.children}
    </pixabaycontext.Provider>
  )
}

export default PixabayState
