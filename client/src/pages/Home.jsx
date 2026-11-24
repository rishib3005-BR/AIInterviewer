import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { useNavigate } from 'react-router-dom';
import { FaArrowRight, FaChartLine, FaMicrophoneAlt, FaUserTie } from 'react-icons/fa';

function Home() {
    const navigate = useNavigate();

    return (
        <div className='min-h-screen bg-[#f3f3f3] flex flex-col'>
            <Navbar />
            <main className='flex-1 w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16'>
                <section className='mx-auto grid w-full max-w-6xl items-center gap-10 rounded-3xl bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2 lg:gap-14 lg:p-14'>
                    <div>
                        <p className='mb-4 inline-flex rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700'>
                            Practice with confidence
                        </p>
                        <h1 className='text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl'>
                            Your next interview starts here.
                        </h1>
                        <p className='mt-5 max-w-xl text-base leading-7 text-gray-600 sm:text-lg'>
                            Experience real-world mock interviews, receive AI-powered insights, and develop the confidence to succeed in your career.
                        </p>
                        <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
                            <button
                                onClick={() => navigate('/interview')}
                                className='inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600'
                            >
                                Start an interview <FaArrowRight aria-hidden='true' />
                            </button>
                            <button
                                onClick={() => navigate('/history')}
                                className='rounded-xl border border-gray-200 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600'
                            >
                                View interview history
                            </button>
                        </div>
                    </div>
                    <div className='grid gap-4 sm:grid-cols-3 lg:grid-cols-1'>
                        {[
                            { icon: FaUserTie, title: 'Choose your role', description: 'Tailor practice to the job you want.' },
                            { icon: FaMicrophoneAlt, title: 'Speak naturally', description: 'Practice with voice or typed answers.' },
                            { icon: FaChartLine, title: 'See your progress', description: 'Review clear, actionable feedback.' },
                        ].map(({ icon: Icon, title, description }) => (
                            <div key={title} className='flex items-start gap-4 rounded-2xl bg-gray-50 p-5'>
                                <span className='rounded-xl bg-emerald-100 p-3 text-emerald-700'>
                                    <Icon aria-hidden='true' />
                                </span>
                                <div>
                                    <h2 className='font-semibold text-gray-900'>{title}</h2>
                                    <p className='mt-1 text-sm leading-6 text-gray-600'>{description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Home;
