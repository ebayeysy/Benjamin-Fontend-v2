import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../assets/img/logo.png';
import { FaExclamationTriangle, FaExclamationCircle, FaSpinner } from "react-icons/fa";
import { authApi } from '../api/api';

export default function Register() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [usernameError, setUsernameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [confirmError, setConfirmError] = useState('');

    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setUsernameError('');
        setEmailError('');
        setPasswordError('');
        setConfirmError('');


        if (!username || !email || !password || !confirmPassword) {
            if (!username) setUsernameError('Username is required.');
            if (!email) setEmailError('Email is required.');
            if (!password) setPasswordError('Password is required.');
            if (!confirmPassword) setConfirmError('Please confirm your password.');
            return;
        }

        if (password !== confirmPassword) {
            setConfirmError('Passwords do not match.');
            return;
        }

        const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
        if (!usernameRegex.test(username)) {
            setUsernameError('Username must be 3-20 characters (letters, numbers, underscore).');
            return;
        }

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;
        if (!passwordRegex.test(password)) {
            setPasswordError('Password must be at least 6 characters and include uppercase, lowercase letters, and a number.');
            return;
        }

        setLoading(true);

        try {
            await authApi.register({
                username,
                email,
                password,
            });


            setLoading(false);
            toast.success(data.message);
            navigate('/verify', { state: { email } }); 

        } catch (error) {
            setLoading(false);
            if (error.response) {
                const status = error.response.status;
                const message = error.response.data.message || 'Something went wrong';

                if (status === 429) {
                    setEmailError('Too many attempts. Please try again later.');
                    return;
                }

                if (message.includes('Username')) {
                    setUsernameError(message);
                } else if (message.includes('Email')) {
                    setEmailError(message);
                } else if (message.includes('Password')) {
                    setPasswordError(message);
                } else {
                    setEmailError(message);
                }

            } else {
                setEmailError('Unable to connect to the server.');
            }
        }
    };

    return (
        <div className="flex justify-center items-center py-10 px-4 sm:px-6">
            <div className="w-full max-w-sm sm:max-w-md backdrop-blur-md rounded-2xl shadow-lg p-6 sm:p-8">
                <div className="flex flex-col items-center justify-center text-center">
                    <img className="w-20 sm:w-28 h-auto py-5" src={Logo} alt="Logo" />
                    <h2 className="text-xl sm:text-2xl font-bold mb-5 text-white">Create your account</h2>
                </div>

                <form onSubmit={handleRegister} className="flex flex-col gap-4">
                    {/* USERNAME */}
                    <div className="flex flex-col">
                        <label className="mb-2 font-medium text-white text-sm sm:text-base">Username</label>
                        <input
                            type="text"
                            placeholder="Enter your username"
                            className={`border rounded-lg p-3 bg-[#050505] text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${usernameError ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-blue-500'
                                }`}
                            value={username}
                            onChange={(e) => { setUsername(e.target.value); setUsernameError(''); }}
                        />
                        {usernameError && (
                            <div className="flex items-center gap-2 mt-3 text-red-500 text-xs sm:text-sm">
                                <FaExclamationTriangle />
                                <span>{usernameError}</span>
                            </div>
                        )}
                    </div>

                    {/* EMAIL */}
                    <div className="flex flex-col">
                        <label className="mb-2 font-medium text-white text-sm sm:text-base">Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className={`border rounded-lg p-3 bg-[#050505] text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${emailError ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-blue-500'
                                }`}
                            value={email}
                            onChange={(e) => { setEmail(e.target.value); setEmailError(''); }}
                        />
                        {emailError && (
                            <div className="flex items-center gap-2 mt-3 text-red-500 text-xs sm:text-sm">
                                <FaExclamationTriangle />
                                <span>{emailError}</span>
                            </div>
                        )}
                    </div>

                    {/* PASSWORD */}
                    <div className="flex flex-col">
                        <label className="mb-2 font-medium text-white text-sm sm:text-base">Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            className={`border rounded-lg p-3 bg-[#050505] text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${passwordError ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-blue-500'
                                }`}
                            value={password}
                            onChange={(e) => { setPassword(e.target.value); setPasswordError(''); }}
                        />
                        {passwordError && (
                            <div className="flex items-center gap-2 mt-3 text-red-500 text-xs sm:text-sm">
                                <FaExclamationCircle className="text-[14px]" />
                                <span>{passwordError}</span>
                            </div>
                        )}
                    </div>

                    {/* CONFIRM PASSWORD */}
                    <div className="flex flex-col">
                        <label className="mb-2 font-medium text-white text-sm sm:text-base">Confirm Password</label>
                        <input
                            type="password"
                            placeholder="Confirm your password"
                            className={`border rounded-lg p-3 bg-[#050505] text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${confirmError ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-blue-500'
                                }`}
                            value={confirmPassword}
                            onChange={(e) => { setConfirmPassword(e.target.value); setConfirmError(''); }}
                        />
                        {confirmError && (
                            <div className="flex items-center gap-2 mt-3 text-red-500 text-xs sm:text-sm">
                                <FaExclamationTriangle />
                                <span>{confirmError}</span>
                            </div>
                        )}
                    </div>

                    {/* BUTTON */}
                    <button
                        type="submit"
                        disabled={loading}
                        className={`flex justify-center items-center gap-2 bg-[#1B2C96] text-white py-3 rounded-lg font-semibold hover:bg-[#243BDA] transition-all ${loading ? 'opacity-75 cursor-not-allowed' : ''
                            }`}
                    >
                        {loading ? <FaSpinner className="animate-spin text-lg" /> : 'Register'}
                    </button>
                </form>

                <p className="mt-5 text-center text-gray-400 text-sm sm:text-base">
                    Already have an account?{' '}
                    <a href="/login" className="text-blue-500 font-semibold hover:underline">
                        Login
                    </a>
                </p>
            </div>
        </div>
    );
}
