import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { FiDownload } from 'react-icons/fi'

const Navbar = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('All')

  const tabs = ['All', 'Music', 'Podcasts']

  return (
    <>
      {/* Top Navbar */}
      <div className='w-full flex justify-between items-center font-semibold'>
        {/* Navigation Arrows */}
        <div className='flex items-center gap-2'>
          <img
            onClick={() => navigate(-1)}
            className='w-8 p-2 bg-black/80 hover:bg-black rounded-full cursor-pointer transition'
            src={assets.arrow_left}
            alt="Back"
          />
          <img
            onClick={() => navigate(1)}
            className='w-8 p-2 bg-black/80 hover:bg-black rounded-full cursor-pointer transition'
            src={assets.arrow_right}
            alt="Forward"
          />
        </div>

        {/* Right Actions */}
        <div className='flex items-center gap-4'>
          <p className='bg-white text-black text-sm px-4 py-1 rounded-full hidden md:block cursor-pointer hover:scale-105 transition'>
            Explore Premium
          </p>

          <button className='flex items-center gap-2 bg-black px-4 py-1 rounded-full text-sm hover:bg-neutral-800 transition'>
            <FiDownload size={14} />
            Install App
          </button>

          <div className='bg-purple-500 text-black w-8 h-8 rounded-full flex items-center justify-center cursor-pointer font-bold'>
            G
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className='flex items-center gap-3 mt-5'>
        {tabs.map(tab => (
          <p
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1 rounded-full cursor-pointer text-sm transition
              ${
                activeTab === tab
                  ? 'bg-white text-black'
                  : 'bg-black hover:bg-neutral-800'
              }`}
          >
            {tab}
          </p>
        ))}
      </div>
    </>
  )
}

export default Navbar
