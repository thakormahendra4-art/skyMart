import React, { useContext } from 'react'
import { NavLink} from 'react-router'
import { MyStore } from '../context/MyContext'


const Navbar = () => {

const { loggedInUser,setLoggedInUser,setIsCartOpen} = useContext(MyStore);



const  logoutUser = ()=>{
  localStorage.removeItem("loggedInUser"); // Remove from localStorage
  setLoggedInUser(null);              // Update React state
}
  
  return (
    <div className='fixed top-0 left-0 right-0 z-50 bg-midnight text-white flex justify-between items-center px-37 py-5'>
      <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-md bg-lime-400 flex items-center justify-center">
            <span className="text-black text-lg ">⚡</span>
          </div>
          <span className="text-xl font-bold">SkyMart</span>
        </div> 

      <div className='flex gap-8 w-50  text-sm '>
        <NavLink to={"/home"}>Home</NavLink>
        <NavLink to={"shop"}>Shop</NavLink>
        <NavLink to={"about"}>About</NavLink>
      </div>

    <div className='flex gap-3 items-center'>
      
      <button className='py-1 border-x rounded-lg px-2 flex gap-1 items-center'>{loggedInUser.name}</button>

      <button onClick={() => setIsCartOpen(true)}><i class="ri-shopping-cart-2-line border-x rounded-sm px-2 py-3'"></i></button>
      <button onClick={logoutUser}><i class="ri-logout-box-r-line border-x rounded-sm px-2 py-1"></i></button>
    </div>

    </div>
  )
}

export default Navbar
