import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setUserData } from './redux/userSlice'
import { ServerUrl } from './config/api'

const Home = lazy(() => import('./pages/Home.jsx'))
const Auth = lazy(() => import('./pages/Auth.jsx'))
const InterviewPage = lazy(() => import('./pages/InterviewPage.jsx'))
const InterviewHistory = lazy(() => import('./pages/InterviewHistory.jsx'))
const Pricing = lazy(() => import('./pages/Pricing.jsx'))
const InterviewReport = lazy(() => import('./pages/InterviewReport.jsx'))

function App() {

  const dispatch = useDispatch()
  useEffect(()=>{
    const getUser = async () => {
      try {
        const result = await axios.get(`${ServerUrl}/api/user/current-user`, {withCredentials:true})
        dispatch(setUserData(result.data))
      } catch (error) {
        console.log(error)
        dispatch(setUserData(null))
      }
    }
    getUser()

  },[dispatch])
  return (
    <Suspense fallback={<main className="flex min-h-screen items-center justify-center text-gray-500" role="status">Loading...</main>}>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/auth' element={<Auth/>}/>
      <Route path='/interview' element={<InterviewPage/>}/>
      <Route path='/history' element={<InterviewHistory/>}/>
      <Route path='/pricing' element={<Pricing/>}/>
      <Route path='/report/:id' element={<InterviewReport/>}/>
      <Route path='*' element={<Home/>}/>
    </Routes>
    </Suspense>
  )
}

export default App
