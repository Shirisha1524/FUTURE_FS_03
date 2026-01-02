import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate, useLocation } from 'react-router-dom'

const Sidebar = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const isActive = path => location.pathname === path

  return (
    <div className='w-[25%] h-full p-3 flex-col gap-3 text-white hidden lg:flex'>
      
      {/* Top Section */}
      <div className='bg-[#121212] h-[15%] rounded-xl flex flex-col justify-center gap-4'>
        
        <div
          onClick={() => navigate('/')}
          className={`flex items-center gap-4 pl-8 py-2 cursor-pointer rounded-lg transition
            ${isActive('/') ? 'bg-[#242424]' : 'hover:bg-[#1f1f1f]'}`}
        >
          <img className='w-6' src={assets.home_icon} alt="home" />
          <p className='font-semibold'>Home</p>
        </div>

        <div className='flex items-center gap-4 pl-8 py-2 cursor-pointer rounded-lg hover:bg-[#1f1f1f] transition'>
          <img className='w-6' src={assets.search_icon} alt="search" />
          <p className='font-semibold'>Search</p>
        </div>

      </div>

      {/* Library Section */}
      <div className='bg-[#121212] h-[85%] rounded-xl flex flex-col'>
        
        {/* Header */}
        <div className='p-4 flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <img className='w-7 opacity-80' src={assets.stack_icon} alt="library" />
            <p className='font-semibold text-sm'>Your Library</p>
          </div>

          <div className='flex items-center gap-3'>
            <img className='w-5 cursor-pointer opacity-70 hover:opacity-100 transition' src={assets.arrow_icon} alt="arrow" />
            <img className='w-5 cursor-pointer opacity-70 hover:opacity-100 transition' src={assets.plus_icon} alt="plus" />
          </div>
        </div>

        {/* Playlist Card */}
        <div className='p-4 bg-[#242424] m-2 rounded-lg flex flex-col gap-1'>
          <h1 className='font-semibold text-sm'>Create your first playlist</h1>
          <p className='font-light text-xs opacity-80'>
            It's easy, we’ll help you
          </p>
          <button className='w-fit px-4 py-1.5 bg-white text-black text-sm rounded-full mt-3 hover:scale-105 transition'>
            Create Playlist
          </button>
        </div>

        {/* Podcast Card */}
        <div className='p-4 bg-[#242424] m-2 rounded-lg flex flex-col gap-1'>
          <h1 className='font-semibold text-sm'>
            Let’s find some podcasts to follow
          </h1>
          <p className='font-light text-xs opacity-80'>
            We’ll keep you updated on new episodes
          </p>
          <button className='w-fit px-4 py-1.5 bg-white text-black text-sm rounded-full mt-3 hover:scale-105 transition'>
            Browse Podcasts
          </button>
        </div>

      </div>
    </div>
  )
}

export default Sidebar
