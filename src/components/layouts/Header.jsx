import React from 'react'
import logo from '../../assets/images/logo.png'
import Images from '../ui/Images'
import { FaUser } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { menuData } from '../../dummyData/menuData'

const Header = () => {
  return (
    <header className='bg-primary py-4 absolute w-full top-0 left-0 z-50'>
      <div className="container">
        <div className='flex justify-between items-center'>
          <Link to='/'>
            <Images src={logo} className=''/>
          </Link>
          <div className='flex gap-9 items-center'>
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
        </div>
      </div>
    </header>
  )
}

export default Header