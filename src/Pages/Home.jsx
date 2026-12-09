import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { getCategories } from '../api'
import { CategCards } from '../components/CategCards'
import { useContext } from 'react'
import { UserContext } from '../context/UserContext'
import { CategContext } from '../context/CategoriesContext'

export const Home = () => {
  const {categories} = useContext(CategContext)  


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

