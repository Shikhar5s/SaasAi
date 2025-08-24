import { useUser } from '@clerk/clerk-react';
import React from 'react'

import { useNavigate } from 'react-router-dom';

const Hero = () => {

  const navigate=useNavigate();
  const {user}=useUser();
  return (
   <div className="bg-white min-h-screen flex flex-col items-center justify-center text-center px-4">
  <h2 class="text-4xl md:text-5xl font-extrabold mb-8">
    <span className="bg-300 px-2 py-1 rounded">CREATE AMAZING TOOLS WITH AI</span>
  </h2>
  <div class="flex gap-6">
    <button onClick={()=>user && navigate('/ai')} className="bg-blue-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-700 transition">
      Start creating
    </button>
    <button className="bg-gray-200 text-gray-800 px-6 py-3 rounded-md font-semibold hover:bg-gray-300 transition">
      Watch demo
    </button>
  </div>
</div>
  )
}

export default Hero
