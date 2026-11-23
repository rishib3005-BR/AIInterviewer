import axios from 'axios';
import { BsRobot } from "react-icons/bs";
import { IoSparklesSharp } from "react-icons/io5";
import { motion } from "motion/react";
import { FcGoogle } from "react-icons/fc";
import { auth, provider } from '../utils/firebase';
import { signInWithPopup } from "firebase/auth";
import { useDispatch } from 'react-redux';
import { useState } from 'react';
import { setUserData } from '../redux/userSlice.js';
import { ServerUrl } from '../config/api.js';

function Auth({ isModel = false }) {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const handleGoogleAuth = async () => {
        setLoading(true);
        setErrorMessage("");
        try{
            const response = await signInWithPopup(auth, provider);
            let user = response.user;
            let name = user.displayName;
            let email = user.email;
            if (!name || !email) {
                throw new Error("Your Google account must include a name and email address.");
            }
            const result = await axios.post(`${ServerUrl}/api/auth/google`, { name, email }, { withCredentials: true });
            dispatch(setUserData(result.data));
        }catch(error){
            console.error(error);
            setErrorMessage(error.response?.data?.message || error.message || "Could not sign in with Google. Please try again.");
            dispatch(setUserData(null));
        } finally {
            setLoading(false);
        }
    }


    return (
        <div className={`${isModel ? 'w-full px-4 py-10' : 'min-h-screen w-full bg-[#f3f3f3] px-4 py-12 sm:px-6 sm:py-20'} flex items-center justify-center`}>
            <motion.div 
            initial={{ opacity: 0, y:-40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.05 }}
            className = 'w-full max-w-md p-8 rounded-3xl bg-white shadow-2xl border border-gray-200'>
                <div className = 'flex items-center justify-center gap-3 mb-6'>
                    <div className='bg-black text-white p-2 rounded-lg'>
                        <BsRobot size={18}/>

                    </div>
                    <h2 className='font-semibold text-md'>AI.Interviewer</h2>
                </div>
                <h1 className='text-2xl md:text-3xl font-semibold text-center leading-snug mb-4'>
                    Continue With{" "}
                    <span className='bg-green-100 text-green-600 px-3 py-1 rounded-full inline-flex items-center gap-2'>
                        <IoSparklesSharp size={18}/>
                        AI Smart Interviewer
                    </span>
                </h1>

                <p className='text-gray-500 text-center text-sm md:text-base leading-relaxed mb-8'>
                    Sign in to start your AI-powered mock interview and get personalized feedback to improve your interview skills.
                </p>

                {errorMessage && (
                    <p role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {errorMessage}
                    </p>
                )}

                <motion.button
                onClick={handleGoogleAuth}
                disabled={loading}
                whileHover={{opacity:0.9, scale: 1.05 }}
                whileTap={{ opacity: 0.95, scale: 0.95 }}
                className='w-full flex items-center justify-center gap-3 py-3 bg-black text-white rounded-full shadow-md disabled:cursor-not-allowed disabled:opacity-60'>

                    <FcGoogle size={20}/>
                    {loading ? "Signing in..." : "Continue with Google"}
                </motion.button>

            </motion.div>


        </div>
    );
};

export default Auth;