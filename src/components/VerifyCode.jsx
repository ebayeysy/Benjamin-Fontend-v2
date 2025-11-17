// src/components/VerifyCode.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../assets/img/logo.png';
import { FaExclamationTriangle, FaSpinner } from "react-icons/fa";
import { toast } from 'react-toastify';
import { authApi } from '../api/api';

export default function VerifyCode() {
    const [email, setEmail] = useState('');
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleVerifyCode = async (e) => {
        e.preventDefault();
        setError('');

        if (!email || !code) {
            setError('Email and verification code are required.');
            return;
        }

        setLoading(true);

        try {
            const response = await authApi.verifyCode({ 
                email,
                code,
            });

            setLoading(false);
            toast.success(response.data.message || "Email confirmed successfully!");
            navigate('/login'); 

        } catch (err) {
            setLoading(false);
            const errorMessage = err.response?.data?.message || 'Verification failed. Try again.';
            setError(errorMessage);
            toast.error(errorMessage);
        }
    };

    return (
        <div className="flex justify-center items-center py-10 px-4 sm:px-6">
            <div className="w-full max-w-sm sm:max-w-md backdrop-blur-md rounded-2xl shadow-lg p-6 sm:p-8">
                <div className="flex flex-col items-center justify-center text-center">
                    <img className="w-20 sm:w-28 h-auto py-5" src={Logo} alt="Logo" />
                    <h2 className="text-xl sm:text-2xl font-bold mb-5 text-white">Verify Your Email</h2>
                    <p className="text-gray-400 mb-6">Please check your email and enter the 6-digit verification code.</p>
                </div>

                <form onSubmit={handleVerifyCode} className="flex flex-col gap-4">
                    {/* EMAIL INPUT (เพื่อให้รู้ว่าจะยืนยัน user คนไหน) */}
                    <div className="flex flex-col">
                        <label className="mb-2 font-medium text-white text-sm sm:text-base">Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className={`border rounded-lg p-3 bg-[#050505] text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${error && !email ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-blue-500'
                                }`}
                            value={email}
                            onChange={(e) => { setEmail(e.target.value); setError(''); }}
                            required
                        />
                    </div>

                    {/* CODE INPUT */}
                    <div className="flex flex-col">
                        <label className="mb-2 font-medium text-white text-sm sm:text-base">Verification Code</label>
                        <input
                            type="text"
                            placeholder="Enter 6-digit code"
                            maxLength={6} // จำกัดความยาว
                            className={`border rounded-lg p-3 bg-[#050505] text-white placeholder-gray-500 focus:outline-none focus:ring-2 text-center text-xl tracking-widest ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-blue-500'
                                }`}
                            value={code}
                            onChange={(e) => { setCode(e.target.value.replace(/[^0-9]/g, '')); setError(''); }} // รับเฉพาะตัวเลข
                            required
                        />
                        {error && (
                            <div className="flex items-center gap-2 mt-3 text-red-500 text-xs sm:text-sm">
                                <FaExclamationTriangle />
                                <span>{error}</span>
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
                        {loading ? <FaSpinner className="animate-spin text-lg" /> : 'Verify Account'}
                    </button>
                </form>
                
                {/* Optional: Request New Code Button */}
                <p className="mt-5 text-center text-gray-400 text-sm sm:text-base">
                    Didn't receive the code?{' '}
                    <button type="button" className="text-blue-500 font-semibold hover:underline" disabled={loading}>
                        Resend Code
                    </button>
                </p>
            </div>
        </div>
    );
}