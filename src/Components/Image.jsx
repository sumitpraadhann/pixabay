import React, { useContext } from 'react'
import pixabaycontext from '../Context/PixabayContext'
pixabaycontext
const Image = () => {
    const {image} = useContext(pixabaycontext)
  return (
    <div className='container my-5'>
    <div className='flex'>
      {image.map((data)=>(
   <div key={data.id}>
    <div className="item">
        <img src={data.largeImageURL} alt="" />
    </div>
   </div>
      ))}
    </div>
    </div>
  )
}

export default Image
