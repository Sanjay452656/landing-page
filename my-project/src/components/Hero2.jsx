import React from 'react'

const Hero2 = () => {
  return (
    <div className='bg-[#f1eee9] h-[80vh] w-full flex flex-col items-center justify-center gap-4'>
      <button className='bg-[#433e37d1] p-2 rounded-2xl'>Permissions</button>
      <p className='text-3xl font-semibold'>Protect all your content</p>
    <div className='flex flex-col items-center text-[#5f5d59]'>
          <p className=''>Dash makes it easy to find files across apps and safeguard sensitive content. With AI-powered search </p>
      <p>and universal access controls, your team stays connected, efficient, and secure.</p>
    </div>
      <button className='p-3 rounded-2xl border-2 text-xl flex gap-4 items-center'>Learn more
        <img src="/src/sidearrow.svg" alt="" />
      </button>
    </div>
  )
}

export default Hero2
