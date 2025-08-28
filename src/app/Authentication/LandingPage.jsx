import React from 'react'
import { Noto_Sans, Poppins } from 'next/font/google'

const notoSans = Noto_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'], 
  variable: '--font-noto-sans',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
})

const LandingPage = () => {
  return (
    <div className='bg-white w-full flex flex-col items-center justify-start'>

      <div className='bg-[#3988ff] h-[45%] w-full p-10 flex flex-col items-center justify-center'>
        <h1 className='text-8xl text-white font-sans font-medium '>Rapid<span className='text-[#FFFF00]'>Rooms</span></h1>
        <h4 className='text-2xl text-white font-sm mt-6 mb-6 font-sans'>Affordable room rentals for everyone ! Host your space, Find your stay</h4>
        <button className='text-xl px-20 py-3 pb-3.5 font-sans text-black bg-[#FFFF00] shadow hover:shadow-xl rounded-full'>Explore Rooms</button>
      </div>


      <div id='featuredRooms' className='bg-[#FFFF00]  w-full'>

        <h3 className='text-3xl text-neutral-700 font-sans font-medium p-6 '>Featured Rooms</h3>

        <div className='flex flex-row flex-nowrap space-x-4  items-start  justify-start overflow-x-auto'>
            
        <div className='bg-white shadow-sm ml-4 hover:shadow-md rounded-md h-[380px] w-[290px] flex flex-col justify-start items-start p-2'>
            <div className='bg-[#3988ff] rounded-sm  h-[190px] w-full flex flex-row justify-between items-start p-2'>
                <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow-md'><h4 className='text-sm font-thin'>Available</h4></div>
                <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow-md'><h4 className='text-sm font-thin'>Rating</h4></div>
            </div>
            <div className='flex flex-col p-2'>
                <h2 className='text-xl text-[#3988ff] font-medium font-sans '>Modern Studio</h2>
                <h2 className='text-md text-[#555657] font-sans mb-2 '>Silicon City Indore, India</h2>
                <div className='flex flex-row space-x-3'>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Wifi</h4></div>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Bed</h4></div>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Water</h4></div>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Parking</h4></div>
                </div>
                <div className='w-full h-[1.5px] bg-[#FFFF00] mt-4 mb-4'></div>
                <div className='flex flex-row justify-between items-start'>
                    <h3 className='text-2xl text-[#3988ff] font-sans font-medium mb-6'>Rs-1200/-</h3>
                    <h4 className='bg-[#3988ff] text-[#FFFF00] px-5 py-2 font-medium rounded-sm shadow hover:text-white hover:bg-black'>Book now</h4>
                </div>
            </div>
            
        </div>

         <div className='bg-white shadow-sm ml-4 hover:shadow-md rounded-md h-[380px] w-[290px] flex flex-col justify-start items-start p-2'>
            <div className='bg-[#3988ff] rounded-sm  h-[190px] w-full flex flex-row justify-between items-start p-2'>
                <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow-md'><h4 className='text-sm font-thin'>Available</h4></div>
                <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow-md'><h4 className='text-sm font-thin'>Rating</h4></div>
            </div>
            <div className='flex flex-col p-2'>
                <h2 className='text-xl text-[#3988ff] font-medium font-sans '>Modern Studio</h2>
                <h2 className='text-md text-[#555657] font-sans mb-2 '>Silicon City Indore, India</h2>
                <div className='flex flex-row space-x-3'>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Wifi</h4></div>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Bed</h4></div>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Water</h4></div>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Parking</h4></div>
                </div>
                <div className='w-full h-[1.5px] bg-[#FFFF00] mt-4 mb-4'></div>
                <div className='flex flex-row justify-between items-start'>
                    <h3 className='text-2xl text-[#3988ff] font-sans font-medium mb-6'>Rs-1200/-</h3>
                    <h4 className='bg-[#3988ff] text-[#FFFF00] px-5 py-2 font-medium rounded-sm shadow hover:text-white hover:bg-black'>Book now</h4>
                </div>
            </div>
            
        </div>

         <div className='bg-white shadow-sm ml-4 hover:shadow-md rounded-md h-[380px] w-[290px] flex flex-col justify-start items-start p-2'>
            <div className='bg-[#3988ff] rounded-sm  h-[190px] w-full flex flex-row justify-between items-start p-2'>
                <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow-md'><h4 className='text-sm font-thin'>Available</h4></div>
                <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow-md'><h4 className='text-sm font-thin'>Rating</h4></div>
            </div>
            <div className='flex flex-col p-2'>
                <h2 className='text-xl text-[#3988ff] font-medium font-sans '>Modern Studio</h2>
                <h2 className='text-md text-[#555657] font-sans mb-2 '>Silicon City Indore, India</h2>
                <div className='flex flex-row space-x-3'>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Wifi</h4></div>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Bed</h4></div>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Water</h4></div>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Parking</h4></div>
                </div>
                <div className='w-full h-[1.5px] bg-[#FFFF00] mt-4 mb-4'></div>
                <div className='flex flex-row justify-between items-start'>
                    <h3 className='text-2xl text-[#3988ff] font-sans font-medium mb-6'>Rs-1200/-</h3>
                    <h4 className='bg-[#3988ff] text-[#FFFF00] px-5 py-2 font-medium rounded-sm shadow hover:text-white hover:bg-black'>Book now</h4>
                </div>
            </div>
            
        </div>

         <div className='bg-white shadow-sm ml-4 hover:shadow-md rounded-md h-[380px] w-[290px] flex flex-col justify-start items-start p-2'>
            <div className='bg-[#3988ff] rounded-sm  h-[190px] w-full flex flex-row justify-between items-start p-2'>
                <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow-md'><h4 className='text-sm font-thin'>Available</h4></div>
                <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow-md'><h4 className='text-sm font-thin'>Rating</h4></div>
            </div>
            <div className='flex flex-col p-2'>
                <h2 className='text-xl text-[#3988ff] font-medium font-sans '>Modern Studio</h2>
                <h2 className='text-md text-[#555657] font-sans mb-2 '>Silicon City Indore, India</h2>
                <div className='flex flex-row space-x-3'>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Wifi</h4></div>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Bed</h4></div>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Water</h4></div>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Parking</h4></div>
                </div>
                <div className='w-full h-[1.5px] bg-[#FFFF00] mt-4 mb-4'></div>
                <div className='flex flex-row justify-between items-start'>
                    <h3 className='text-2xl text-[#3988ff] font-sans font-medium mb-6'>Rs-1200/-</h3>
                    <h4 className='bg-[#3988ff] text-[#FFFF00] px-5 py-2 font-medium rounded-sm shadow hover:text-white hover:bg-black'>Book now</h4>
                </div>
            </div>
            
        </div>

         <div className='bg-white shadow-sm ml-4 hover:shadow-md rounded-md h-[380px] w-[290px] flex flex-col justify-start items-start p-2'>
            <div className='bg-[#3988ff] rounded-sm  h-[190px] w-full flex flex-row justify-between items-start p-2'>
                <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow-md'><h4 className='text-sm font-thin'>Available</h4></div>
                <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow-md'><h4 className='text-sm font-thin'>Rating</h4></div>
            </div>
            <div className='flex flex-col p-2'>
                <h2 className='text-xl text-[#3988ff] font-medium font-sans '>Modern Studio</h2>
                <h2 className='text-md text-[#555657] font-sans mb-2 '>Silicon City Indore, India</h2>
                <div className='flex flex-row space-x-3'>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Wifi</h4></div>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Bed</h4></div>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Water</h4></div>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Parking</h4></div>
                </div>
                <div className='w-full h-[1.5px] bg-[#FFFF00] mt-4 mb-4'></div>
                <div className='flex flex-row justify-between items-start'>
                    <h3 className='text-2xl text-[#3988ff] font-sans font-medium mb-6'>Rs-1200/-</h3>
                    <h4 className='bg-[#3988ff] text-[#FFFF00] px-5 py-2 font-medium rounded-sm shadow hover:text-white hover:bg-black'>Book now</h4>
                </div>
            </div>
            
        </div>

         <div className='bg-white shadow-sm ml-4 hover:shadow-md rounded-md h-[380px] w-[290px] flex flex-col justify-start items-start p-2'>
            <div className='bg-[#3988ff] rounded-sm  h-[190px] w-full flex flex-row justify-between items-start p-2'>
                <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow-md'><h4 className='text-sm font-thin'>Available</h4></div>
                <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow-md'><h4 className='text-sm font-thin'>Rating</h4></div>
            </div>
            <div className='flex flex-col p-2'>
                <h2 className='text-xl text-[#3988ff] font-medium font-sans '>Modern Studio</h2>
                <h2 className='text-md text-[#555657] font-sans mb-2 '>Silicon City Indore, India</h2>
                <div className='flex flex-row space-x-3'>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Wifi</h4></div>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Bed</h4></div>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Water</h4></div>
                    <div className='bg-[#FFFF00] px-2.5 py-0.5 rounded-sm shadow'><h4 className='text-sm font-thin'>Parking</h4></div>
                </div>
                <div className='w-full h-[1.5px] bg-[#FFFF00] mt-4 mb-4'></div>
                <div className='flex flex-row justify-between items-start'>
                    <h3 className='text-2xl text-[#3988ff] font-sans font-medium mb-6'>Rs-1200/-</h3>
                    <h4 className='bg-[#3988ff] text-[#FFFF00] px-5 py-2 font-medium rounded-sm shadow hover:text-white hover:bg-black'>Book now</h4>
                </div>
            </div>
            
        </div>

        </div>
        
        <div className='flex flex-col space-y-10 p-8 pt-16 pb-16'>

            <div className='flex flex-row space-x-10  items-center justify-center'>
                <div className='flex flex-col bg-white shadow-sm hover:shadow-xl p-6 justify-end rounded-xl h-[250px] w-[45%]'>
                     <h2 className='text-xl text-[#3988ff] font-medium font-sans '>Find Room Anywhere</h2>
                     <h2 className='text-md text-[#555657] font-sans mb-2 '>Silicon City Indore, India</h2>
                </div>
                 <div className='flex flex-col bg-white shadow-sm hover:shadow-xl p-6 justify-end rounded-xl h-[250px] w-[45%]'>
                     <h2 className='text-xl text-[#3988ff] font-medium font-sans '>Find Room Anywhere</h2>
                     <h2 className='text-md text-[#555657] font-sans mb-2 '>Silicon City Indore, India</h2>
                </div>
            </div>

             <div className='flex flex-row space-x-10 items-center justify-center'>
                <div className='flex flex-col bg-white shadow-sm hover:shadow-xl p-6 justify-end rounded-xl h-[250px] w-[45%]'>
                     <h2 className='text-xl text-[#3988ff] font-medium font-sans '>Find Room Anywhere</h2>
                     <h2 className='text-md text-[#555657] font-sans mb-2 '>Silicon City Indore, India</h2>
                </div>
                 <div className='flex flex-col bg-white shadow-sm hover:shadow-xl p-6 justify-end rounded-xl h-[250px] w-[45%]'>
                     <h2 className='text-xl text-[#3988ff] font-medium font-sans '>Find Room Anywhere</h2>
                     <h2 className='text-md text-[#555657] font-sans mb-2 '>Silicon City Indore, India</h2>
                </div>
            </div>
            
        </div>

      </div>

      <div className='bg-white h-[20%] w-full p-8 flex flex-col items-center justify-center'>
        <h1 className='text-4xl text-[#3988ff] font-sans font-medium '>Ready to get started</h1>        
        <button className='text-xl px-20 py-3 pb-3.5 font-sans text-black hover:bg-black hover:text-white mt-5 bg-[#FFFF00] shadow hover:shadow-xl rounded-full'>Create Account</button>
        <h4 className='text-xl text-[#3988ff] font-sm mt-5 font-sans'>© {new Date().getFullYear()} Rapid Rooms. All rights reserved.</h4>

      </div>

    </div>
  )
}

export default LandingPage
