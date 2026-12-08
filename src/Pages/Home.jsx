import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { getCategories } from '../api'
import { CategCards } from '../components/CategCards'

export const Home = () => {

  const [categories, setCategories] = useState(null)

  useEffect(() => {
    getCategories().then(setCategories)
  
  }, [])
  

  categories && console.log(categories);
  

  
    
  return (
    <div className='flex flex-wrap justify-center items-center gap-4 p-4'>
       {
        categories && categories.map(obj => (
          < CategCards key={obj.id} data={obj}/>
        ))
      }
    </div>
   
  )
}

