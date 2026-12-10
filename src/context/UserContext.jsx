import { onAuthStateChanged, signOut } from 'firebase/auth'
import { useState } from 'react'
import { createContext } from 'react'
import { auth } from '../firebase'
import { useEffect } from 'react'

export const UserContext = createContext()

export const UserProvider = ({children}) => {
    const [user, setUser] = useState(null)
    const [isAuthLoading, setIsAuthLoading] = useState(true)

    useEffect(() => {
      const unsubscribe = onAuthStateChanged(
        auth,
        (currentuser) => {
          setUser(currentuser)
          setIsAuthLoading(false)
        },
        (error) => {
          console.error('Hitelesítési állapot lekérési hiba:', error)
          setIsAuthLoading(false)
        }
      )
    
      return () =>  unsubscribe()
      
    }, [])

    

    const LogoutUser = async() => {
        await signOut(auth)
    }
    

  return (
    <UserContext.Provider value={{user,LogoutUser,isLoggedIn:!!user,isAuthLoading}}>
        {children}
    </UserContext.Provider>
  )
}
