import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { UserContext, UserProvider } from './context/UserContext.jsx'
import { useContext } from 'react'
import { CategProvider } from './context/CategoriesContext.jsx'

createRoot(document.getElementById('root')).render(

        <UserProvider>
            <CategProvider>
                  <App />
            </CategProvider>
        </UserProvider>
)
