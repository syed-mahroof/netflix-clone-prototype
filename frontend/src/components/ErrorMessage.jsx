// src/components/ErrorMessage.jsx

import React from 'react';
import { useDispatch } from 'react-redux';
import { clearError } from '../store/moviesSlice';

const ErrorMessage = ({ message }) => {
  const dispatch = useDispatch();

  return (
    <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 max-w-md w-full mx-4">
      <div className="bg-red-600 text-white px-6 py-4 rounded-lg shadow-lg flex items-center justify-between">
        <p className="font-medium">{message}</p>
        <button
          onClick={() => dispatch(clearError())}
          className="ml-4 text-white hover:text-gray-200 text-xl font-bold"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default ErrorMessage;