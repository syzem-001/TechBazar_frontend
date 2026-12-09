import React from 'react'
import { NavLink, useNavigate } from 'react-router'
import { FiShoppingCart } from "react-icons/fi";
import { GrTechnology } from "react-icons/gr";
import { IoLogIn } from "react-icons/io5";
import { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { CiLogout } from "react-icons/ci";

export const Header = () => {

  const {user,LogoutUser,isLoggedIn} = useContext(UserContext)
  const navigate = useNavigate()

  const navLinkClass = ({ isActive }) =>`btn ${isActive ? "text-sky-300": "" }`

  const HanleLogout = async() => {
    await LogoutUser()
    navigate('/')
  }

  return (
    <header className="bg-white shadow-sm">
      <div className="navbar max-w-7xl mx-auto px-4">

        <div className="hidden sm:block flex-1">
          <NavLink to="/" className="text-2xl font-bold text-slate-500">
            <GrTechnology />
          </NavLink>
        </div>

        <div className="flex items-center gap-2">
          <NavLink to="/" className={navLinkClass}> Kezdőlap</NavLink>

          <NavLink to="/products" className={navLinkClass}>Termékek</NavLink>
          {
            isLoggedIn &&
                <NavLink to="AddProduct" className={navLinkClass}>Hírdetés</NavLink>
          }
          {
             isLoggedIn ? 
              <>
                <div className="w-10 rounded-full">
                  <img className='rounded-full'
                    src={user.photoURL} />
                </div>
                <button onClick={HanleLogout}
                     className='btn '><CiLogout/>
                </button>
              </>
                :
                <NavLink to="/login" className={navLinkClass}><IoLogIn/></NavLink>
          }
        
        </div>

      </div>
</header>
  )
}


