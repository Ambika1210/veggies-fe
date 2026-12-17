import React from 'react';
import { Navigate, Link } from 'react-router-dom';

const Unauthorised = () => {
    let token = localStorage.getItem("token");
    if (token) {
        try {
            token = JSON.parse(token);
        } catch {}
    }
    if (!token || token === "null" || token === "undefined") {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4 text-center">
            <h1 className="text-3xl font-bold text-red-600 mb-2">403 - Unauthorised</h1>
            <p className="text-gray-600 mb-6">Aapke paas is page ko access karne ki permission nahi hai.</p>
            <Link
                to="/"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
                Back to Home
            </Link>
        </div>
    );
};

export default Unauthorised;