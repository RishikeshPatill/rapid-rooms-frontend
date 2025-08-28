import React from 'react'

const Login = () => {
  return (
     <div className='h-screen w-screen flex bg-[#EAF6FB] items-center justify-center p-8 '>
      <div className='hover:shadow-xl rounded-xl bg-white flex flex-col  items-center w-[400px] pl-8 pr-8 pt-12 pb-12 space-y-2 '>
            <h3 className='text-sm text-black font-light'>WELCOME BACK TO</h3>
             <h3 className='text-4xl text-blue-500 font-bold'>Rapid Rooms</h3>
        <form 
        className='flex flex-col items-center justify-center w-full  '>
            {/* <h3 className='text-4xs text-black font-sans'>Enter your login credentials:</h3> */}

            <input 
            required className='
               w-full px-3.5 py-2.5 m-2.5 mt-6 
               rounded
               shadow-sm
               focus:shadow-xl 
               focus:outline-none 
               
               transition'
             
            type="email" placeholder='enter your email'/>

            <input
            required className='     
               w-full px-3.5 py-2.5 m-2.5  
               rounded
               shadow-sm 
               focus:shadow-xl 
               focus:outline-none 
               
               transition'
            
            type="password" placeholder='enter your password' />

            <button className='bg-blue-500 rounded font-serif m-2.5 mt-10 hover:shadow-xl hover:bg-black  text-xl  py-2 pb-2.5 px-10 w-full font-medium text-white'>Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login
