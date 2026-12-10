import React, { useContext } from 'react'
import pixabaycontext from '../Context/PixabayContext'

const Navbar = () => {
    const {fetchimg,setquery} = useContext(pixabaycontext)
  return (
    <>
    <div className='container text-center my-3'>
<button onClick={()=>fetchimg("fashion")} className="btn btn-outline-primary mx-3">Fashion</button>
<button onClick={()=>fetchimg("nature")} className="btn btn-outline-light mx-3">Nature</button>
<button onClick={()=>fetchimg("science")} className="btn btn-outline-info mx-3">Science</button>
<button onClick={()=>fetchimg("education")} className="btn btn-outline-primary mx-3">Education</button>
<button onClick={()=>fetchimg("feeling")} className="btn btn-outline-warning mx-3">Feeling</button>
<button onClick={()=>fetchimg("health")} className="btn btn-outline-info mx-3">Health</button>
<button onClick={()=>fetchimg("people")} className="btn btn-outline-primary mx-3">People</button>
<button onClick={()=>fetchimg("religion")} className="btn btn-outline-light mx-3">Religion</button>
    </div>
    <div className='container ' style={{width:"800px"} }>
<input onChange={(e)=>{setquery(e.target.value)}} type="text" className='form-control bg-dark text-white ' />
    </div>
    </>
  )
}
  
export default Navbar
