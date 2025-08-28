import React from 'react'

const Header = () => {
  return (
    <div className='flex flex-row justify-between items-center p-1 pr-8 pl-8 bg-white'>
      <h3 className='text-2xl text-black font-sans font-medium '>RapidRooms</h3>
      <div className='flex flex-row  items-center justify-between ml-16'>
        <h4 className='text-black hover:text-[#3988ff] font-sm mt-6 mb-6 font-sans mr-8'>Explore rooms</h4>
        <h4 className='text-black hover:text-[#3988ff] font-sm mt-6 mb-6 font-sans mr-8'>Community</h4>
        <h4 className='text-black hover:text-[#3988ff] font-sm mt-6 mb-6 font-sans mr-8'>Become a host</h4>
      </div>
      <div className='flex flex-row space-x-4'>
        <button className='text-black px-5 py-1.5 pb-2 font-sans bg-[#FFFF00] shadow hover:bg-black hover:text-white'>List Room</button>
        <button className='text-white px-5 py-1.5 pb-2 font-sans bg-[#3988ff] shadow hover:bg-black hover:text-white'>Sign In</button>
      </div>
      </div>
  )
}

export default Header
