
import { signInWithPopup } from 'firebase/auth'
import { GoogleAuthProvider } from 'firebase/auth'
import { auth } from '../firebase'
import { useLocation, useNavigate } from 'react-router'
import { SaveUsers } from '../api'

const provider = new GoogleAuthProvider()

export const Login = () => {

  const navigate =  useNavigate()
  const location = useLocation()

  const handeLogin = async() =>
  {
    try {
     const result = await signInWithPopup(auth,provider)
     const success = await SaveUsers(result.user)
     if(success)navigate(location.state?.from?.pathname ?? '/', {replace:true})
     else console.log('nem sikerült a mentése')
    } catch (error) {
      console.error('Google-bejelentkezési hiba:', error)
    }
  }

  return (
   <div className='flex justify-center items-center p-4 '>
      <button className='btn btn-accent p-4' onClick={handeLogin}>Bejelentkezés</button>
   </div>
  )
}
