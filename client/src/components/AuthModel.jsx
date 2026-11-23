import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { FaTimes } from "react-icons/fa";
import Auth from '../pages/Auth.jsx';

function AuthModel({onClose}) {
    const {userData} = useSelector((state)=>state.user)

    useEffect(()=>{
        if(userData){
            onClose()
        }

    },[userData , onClose])

  return (
    <div className='fixed inset-0 z-[999] flex items-center justify-center overflow-y-auto bg-black/40 px-4 py-6 backdrop-blur-sm'>
        <div className='relative my-auto w-full max-w-md rounded-3xl bg-white'>
            <button aria-label="Close sign in" onClick={onClose} className='absolute right-4 top-4 z-10 rounded-full bg-white p-2 text-gray-800 shadow hover:text-black'>
             <FaTimes size={18}/>
            </button>
            <Auth isModel={true}/>


        </div>

      
    </div>
  )
}

export default AuthModel
