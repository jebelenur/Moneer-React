import React from 'react'
import errorbg from '../../assets/images/errorbg.png'
import erroroverlay from '../../assets/images/erroroverlay.png'
import Images from '../ui/Images'
import { Link } from 'react-router-dom'

const Error = () => {
  return (
    <section className='h-screen w-full flex items-center justify-center py-11 relative'>
      <Images src={errorbg} className='w-[96%] xl:w-[87%] 2xl:w-[80%] hidden lg:block'/>
      <div className='lg:absolute lg:left-[49%] lg:top-[22%] 2xl:top-[30%]'>
        <Images src={erroroverlay} className='hidden lg:block'/>
        <div className='flex flex-col items-center lg:absolute lg:top-20 lg:left-1/2 lg:-translate-x-1/2'>
          <span className='font-bold text-[120px] text-[#5F5FFF] font-montserrat block leading-none'>404</span>
          <p className='text-base font-bold text-[#000619] font-montserrat capitalize'>sorry, page not found</p>
          <Link to='/' className='mt-[18px] bg-linear-(--error-btn-bg) text-sm text-white font-montserrat font-semibold py-4 px-[30px] capitalize inline-block rounded-[25.5px]' >Back to Home page</Link>
        </div>
      </div>
    </section>
  )
}

export default Error