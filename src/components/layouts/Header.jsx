import React, { useEffect, useState } from 'react'
import logo from '../../assets/images/logo.png'
import Images from '../ui/Images'
import { FaBars, FaUser } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { menuData } from '../../dummyData/menuData'
import { FaXmark } from 'react-icons/fa6'

const Header = () => {

  const [sidebarOpen, setsidebarOpen] = useState(false)

  useEffect(()=>{
    document.body.style.overflow = sidebarOpen ? "hidden": "auto"
    return () =>{
      document.body.style.overflow = "auto"
    }
  },[sidebarOpen])

  return (
    <header className='bg-primary py-4 absolute w-full top-0 left-0 z-50'>
      <div className="container">
        <div className='flex justify-between items-center'>
          <Link to='/'>
            <Images src={logo} className=''/>
          </Link>
          <div className='hidden lg:flex gap-9 items-center'>
            <ul className='flex gap-[55px]'>
              {
                menuData.map((item, index)=>(
                  <li key={index}>
                    <Link to={item.url} className='text-white text-base font-lato font-extrabold tracking-[0.8px] relative after:absolute after:bottom-[-7px] after:left-1/2 after:-translate-x-1/2 after:w-0 hover:after:w-full after:transition-all after:duration-300 after:h-[2px] after:bg-linear-(--navbar-hover-bg) after:content-[""] after:rounded-[3px] capitalize'>{item.label}</Link>
                  </li>
                ))}
            </ul>
            <FaUser className='text-white cursor-pointer' />
          </div>
          <button onClick={()=>setsidebarOpen(true)} className='lg:hidden'>
            <FaBars className='text-white text-2xl hover:text-secondary'/>
          </button>
        </div>
      </div>
      <div onClick={()=> setsidebarOpen(false)} className={`fixed inset-0 bg-black/40 transition-all duration-300 lg:hidden ${sidebarOpen ? 'opacity-100 visible': 'opacity-0 invisible'}`} />
      <aside className={`fixed top-0 right-0 h-screen w-[300px] bg-primary z-1000 trasition-all duration-300 ease-in-out lg:hidden p-6 ${sidebarOpen ? 'translate-x-0': 'translate-x-full'}`}>
        {/* sidebar header */}
        <div className='flex justify-between items-center mb-10'>
          <Link to='/' onClick={()=>setsidebarOpen(false)}>
                <Images src={logo} alt='logo'/>
          </Link>
          <button onClick={()=> setsidebarOpen(false)} className='text-white' aria-label='Close menu'>
              <FaXmark className='text-2xl'/>
          </button>
        </div>

        {/* sidebar menu */}
        <ul className='flex flex-col gap-y-7'>
          {
            menuData.map((item)=>(
              <li key={item.id}>
                <Link to={item.url} onClick={()=>setsidebarOpen(false)} className='text-white text-base font-lato capitalize tracking-[0.8px]'>
                  {item.label}
                </Link>
              </li>
            ))}
        </ul>

        {/* user icon  */}
        <div className='mt-10 flex gap-2 items-center text-white text-base font-lato capitalize tracking-[0.8px]'>
          <FaUser className='text-white text-xl cursor-pointer'/> 
          <span>Profile</span>
        </div>
      </aside>
    </header>
  )
}

export default Header