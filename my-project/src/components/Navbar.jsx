import React from 'react'

const Navbar = () => {
  return (
    <nav className='w-full flex p-4   gap-50 bg-[#fff] items-center shadow-md fixed top-0'>
        <div className='flex w-full justify-around gap-15 items-center font-semibold '>
            <div className='flex gap-1 items-center '>
            <img className='bg-[#0061fe] p-1' src="src\dropbox.svg" alt="" />
            <p className='font-bold text-xl'>Dropbox</p>
            </div>
            <ul className='flex  w-full gap-10'>
                <div className='flex items-center gap-0.5'>
                    <li>Products</li>
                    <img src="src\arrow.svg" alt="" />
                </div>
               <div className='flex gap-0.5 items-center'>
                 <li>Solutions</li>
               <img src="src\arrow.svg" alt="" />
               </div>
                
                <li>Enterprise</li>
                <li>Pricing</li>
            </ul>
        </div>
        <div className='w-full '>
            <ul className='flex items-center w-full gap-6'>
                <div className='flex items-center gap-2'>
                    <img src="src\gobal.svg" alt="" />
                    <li>Contact Sales</li>
                </div>
              <div className='flex gap-0.5'>
                  <li>Get app</li>
               <img src="src\arrow.svg" alt="" />
              </div>
            
                <li>Sign up</li>
                <li>Log in</li>
                <button className='bg-[#0061fe] p-1.5 rounded-2xl px-3'>Get Started</button>
            </ul>
        </div>
    </nav>
  )
}

export default Navbar
