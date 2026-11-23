import { lazy, Suspense, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from "axios"
import { ServerUrl } from '../config/api';

const Step3Report = lazy(() => import('../components/Step3Report.jsx'))
function InterviewReport() {
  const {id} = useParams()
  const [report,setReport] = useState(null);
  const [errorMessage,setErrorMessage] = useState("");
   
  useEffect(()=>{
    let cancelled = false;
    const fetchReport = async () => {
      try {
        const result = await axios.get(ServerUrl + "/api/interview/report/" + id , {withCredentials:true})

        if (!cancelled) setReport(result.data)
      } catch (error) {
        if (!cancelled) {
          setErrorMessage(error.response?.data?.message || "Could not load this interview report.");
        }
      }
    }

    fetchReport()
    return () => { cancelled = true; };
  },[id])


    if (!report) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg">
          {errorMessage || "Loading report..."}
        </p>
      </div>
    );
  }

  return (
    <Suspense fallback={<p className="p-8 text-center text-gray-500" role="status">Loading report...</p>}>
      <Step3Report report={report}/>
    </Suspense>
  )
}

export default InterviewReport
