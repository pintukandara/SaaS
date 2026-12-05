import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import api from '../api/axios';
import Brand from '../components/LandingPage/Brand';
import LoginPreview from '../components/LoginPreview';
import { useUser } from '../context/UserContext';
function Login() {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
    });
    // const [user,setUser] = useState(null);

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const {fetchUser} = useUser();


    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);


        try {
            const response = await api.post('/auth/login/', formData);
            localStorage.setItem('access_token', response.data.access);
            localStorage.setItem('refresh_token', response.data.refresh);
            const success = await fetchUser();
            if (success) {
                navigate('/dashboard');
            }
            else {
                setError("Unable to load your profile, Please sign in again")
            }

        } catch (err) {
            setError(err.response?.data?.detail || 'Invalid credentials');
        } finally {
            setFormData({
                username:"",
                password:"",
            })
            setLoading(false);
        }
    };


    return (
        <>
        <div className='flex min-h-screen '>
            <LoginPreview />
            <div className='relative flex w-full items-center justify-center bg-white px-6 py-10 sm:px-8 lg:w-[45%] lg:py-8'>
                <Link
                    to='/'
                    className='absolute right-6 top-6 inline-flex min-h-11 items-center gap-2 rounded-sm text-base font-medium text-gray-600 hover:text-gray-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-600 sm:right-8 sm:top-8'
                >
                    <ArrowLeft size={18} aria-hidden='true' />
                    Back to home
                </Link>
                <div className='w-full max-w-[400px] text-left '>
                <div className='mb-10 lg:hidden'>
                    <Brand />
                </div>
                <h1 className='text-[31px] font-bold mb-2'>Welcome Back</h1>
                <p className='text-[20px] text-gray-700 mb-8'>Sign in to your workspace.</p>

                <form onSubmit={handleSubmit} className='space-y-5 '>
                    <div><label
                    htmlFor='username'
                    className='font-medium text-[16px] block mb-2'
                    >
                        Username
                    </label>
                    <input
                    type="text"
                    id="username"
                    className='w-full border-2 border-gray-500 px-2 py-2 h-[48px] rounded-[8px] focus:outline-2 outline-purple-600 outline-offset-1 '
                    placeholder='Please Enter username'
                    name='username'
                    value={formData.username}
                    onChange={handleChange}
                     /></div>
                    <div>
                        <label
                    htmlFor="password"
                    className='font-medium text-[16px] block mb-2'

                    >
                        Password

                    </label>
                    <input
                    type="password"
                    id='password'
                    name='password'
                    value={formData.password}
                    onChange={handleChange}
                    className='w-full border-2 border-gray-500 px-2 py-2 h-[48px] rounded-[8px] focus:outline-2 outline-purple-600 outline-offset-1'
                    placeholder='.....'
                     />
                    </div>
                    <button
                        type='submit'
                        disabled={loading}
                        className='h-[48px] rounded-[8px] w-full bg-purple-700 text-white'
                    >
                        {loading ? 'Signing in…' : 'Sign in'}
                    </button>

                </form>
                </div>
                </div>
        </div>


        </>
    );
}

export default Login;
