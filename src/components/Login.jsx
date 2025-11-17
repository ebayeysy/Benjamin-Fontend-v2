import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Logo from '../assets/img/logo.png';
import { authApi } from '../api/api';
import { FaExclamationTriangle, FaExclamationCircle, FaSpinner } from "react-icons/fa";
import axios from 'axios';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(false);
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [loading, setLoading] = useState(false);
    const [notification, setNotification] = useState(null);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setEmailError('');
        setPasswordError('');
        setNotification(null);
        setLoading(true);

        try {
            const { data } = await authApi.login({
                username: email,
                password,
            });

            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data));

            setNotification({
                message: '✅ Login successful! Redirecting...',
                type: 'success',
                duration: 2000,
            });

            setTimeout(() => {
                setLoading(false);
                navigate('/dashboard');
            }, 1500);

        } catch (error) {
            let errorMsg = 'An unknown error occurred.';

            if (error.response) {
                const { field, message } = error.response.data;
                setEmailError('');
                setPasswordError('');

                if (field === 'email') setEmailError(message);
                else if (field === 'password') setPasswordError(message);
                else if (field === 'both') {
                    setEmailError(message);
                    setPasswordError(message);
                } else {
                    errorMsg = message;
                }
            } else {
                errorMsg = 'Unable to connect to the server.';
                setEmailError('Unable to connect to the server.');
            }

            setNotification({
                message: errorMsg,
                type: 'error',
                duration: 5000,
            });

            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center px-4 py-10 sm:px-6">
            <div className="w-full max-w-sm sm:max-w-md backdrop-blur-md rounded-2xl shadow-lg p-6 sm:p-8">
                {/* ... ส่วนหัว ... */}
                <div className="flex flex-col items-center justify-center text-center">
                    <img className="w-20 sm:w-28 h-auto py-4" src={Logo} alt="Logo" />
                    <h2 className="text-base sm:text-lg font-bold mb-5 text-white">Don't have an account yet?
                        <a href="/register" className="text-blue-500 font-semibold hover:underline"> Register</a>
                    </h2>
                </div>

                <form onSubmit={handleLogin} className="flex flex-col gap-4">
                    {/* ... ส่วน Email Input และ Error ... */}
                    <div className="flex flex-col">

                        <input
                            type="text"
                            placeholder="Enter your email or username"
                            className={`border rounded-lg p-3 text-sm sm:text-base focus:outline-none focus:ring-2 bg-[#050505] text-white placeholder-gray-500 ${emailError ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-blue-500'}`}
                            value={email}
                            onChange={(e) => { setEmail(e.target.value); if (emailError) setEmailError(''); }}
                        />
                        {emailError && (
                            <div className="flex items-center gap-2 mt-3 text-red-500 text-xs sm:text-sm">
                                <FaExclamationTriangle />
                                <span>{emailError}</span>
                            </div>
                        )}
                    </div>

                    {/* ... ส่วน Password Input และ Error ... */}
                    <div className="flex flex-col">
                        <label className="mb-2 font-medium text-white text-sm sm:text-base">Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            className={`border rounded-lg p-3 text-sm sm:text-base focus:outline-none focus:ring-2 bg-[#050505] text-white placeholder-gray-500 ${passwordError ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-blue-500'}`}
                            value={password}
                            onChange={(e) => { setPassword(e.target.value); if (passwordError) setPasswordError(''); }}
                        />
                        {passwordError && (
                            <div className="flex items-center gap-2 mt-3 text-red-500 text-xs sm:text-sm">
                                <FaExclamationCircle className="text-[14px]" />
                                <span>{passwordError}</span>
                            </div>
                        )}
                    </div>

                    {/* ... ส่วน Checkbox และลิงก์ ... */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-xs sm:text-sm text-gray-400 gap-2 sm:gap-0">
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={remember}
                                onChange={() => setRemember(!remember)}
                                className="w-4 h-4 rounded border-gray-400 focus:ring-2 focus:ring-blue-500"
                            />
                            Remember me for 30 days
                        </label>
                        <a href="/forgot-password" className="text-blue-500 font-semibold hover:underline">Forgot password?</a>
                    </div>

                    {/* ... ส่วนปุ่ม Login ... */}
                    <button
                        type="submit"
                        disabled={loading}
                        className={`flex justify-center items-center gap-2 bg-[#1B2C96] text-white py-3 rounded-lg font-semibold hover:bg-[#243BDA] transition-all text-sm sm:text-base ${loading ? 'opacity-75 cursor-not-allowed' : ''}`}
                    >
                        {loading ? <FaSpinner className="animate-spin text-lg" /> : 'Login'}
                    </button>
                </form>
                <ToastContainer />
            </div>
        </div>
    );
}