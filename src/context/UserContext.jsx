import { onAuthStateChanged, signOut } from 'firebase/auth'
import React from 'react'
import { useState } from 'react'
import { createContext } from 'react'
import { auth } from '../firebase'
import { useEffect } from 'react'
import { getProducts } from '../api'

export const UserContext = createContext()

export const UserProvider = ({children}) => {
    const [user, setUser] = useState(null)

    useEffect(() => {
      const unsubscribe = onAuthStateChanged(auth, (currentuser) => setUser(currentuser))
    
      return () =>  unsubscribe()
      
    }, [])

    

    const LogoutUser = async() => {
        await signOut(auth)
    }
    

  return (
    <UserContext.Provider value={{user,LogoutUser,isLoggedIn:!!user,}}>
        {children}
    </UserContext.Provider>
  )
}
