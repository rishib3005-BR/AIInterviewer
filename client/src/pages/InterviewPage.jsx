import { lazy, Suspense, useState } from 'react'
import Step1SetUp from '../components/Step1SetUp'
import Step2Interview from '../components/Step2Interview'

const Step3Report = lazy(() => import('../components/Step3Report.jsx'))

function InterviewPage() {
    const [step,setStep] = useState(1)
    const [interviewData,setInterviewData] = useState(null)
    const [errorMessage,setErrorMessage] = useState("")

  return (
    <div className='min-h-screen bg-gray-50'>
        {step===1 && (
            <Step1SetUp onStart={(data)=>{
                    if (!Array.isArray(data?.questions) || data.questions.length === 0) {
                        setErrorMessage("The interview could not be created because no questions were returned. Please try again.");
                        return;
                    }
                    setErrorMessage("");
                    setInterviewData(data);
                    setStep(2)}}/>
            )}

             {step===2 && (
                <Step2Interview interviewData={interviewData}
            onFinish={(report)=>{setInterviewData(report);
                setStep(3)
            }}
            />
        )}

          {step===3 && (
              <Suspense fallback={<p className="p-8 text-center text-gray-500" role="status">Loading report...</p>}>
                  <Step3Report report={interviewData}/>
              </Suspense>
          )}

        {errorMessage && (
            <p role="alert" className="mx-auto my-6 max-w-2xl rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {errorMessage}
            </p>
        )}
    </div>
  )
}

export default InterviewPage
