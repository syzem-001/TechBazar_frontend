import { onAuthStateChanged, signOut } from 'firebase/auth'
import React from 'react'
import { useState } from 'react'
import { createContext } from 'react'
import { auth } from '../firebase'
import { useEffect } from 'react'
import { getCategories, getConditions } from '../api'
export const CategContext = createContext()

export const CategProvider = ({children}) => {
    const [categories, setCategories] = useState(null)
    const [ conditions, setConditions] = useState(null)

    useEffect(() => {
        getCategories().then(setCategories)
        getConditions().then(setConditions)
      
    }, [])
    
    categories && console.log(categories);
    

  return (
    <CategContext.Provider value={{categories, conditions}}>
        {children}
    </CategContext.Provider>
  )
}
