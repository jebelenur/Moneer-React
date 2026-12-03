import React from 'react'
import breadcrumbbg from '../../assets/images/breadcrumbbg.jpg'
import { Link } from 'react-router-dom'
import { GoChevronRight } from 'react-icons/go'

const BreadCrumbs = ({title, routeName, parentRouteName='home', parentRouteUrl='/', bg=breadcrumbbg}) => {
  return (
    <section style={{backgroundImage: `url(${bg})`}} className='bg-center bg-cover bg-no-repeat pt-28 xl:pt-[172px] pb-10 xl:pb-[125xpx]'>
        <div className='container'>
            <h3 className='text-white text-center font-montserrat text-[34px] font-bold leading-12 uppercase'>{title}</h3>
            <div className='mt-3 sm:mt-7 xl:mt-10 flex items-center justify-center gap-x-2'>
                <Link to={parentRouteUrl} className='inline-block mb-1'>
                    <span className='text-white text-sm font-lato font-bold capitalize'>{parentRouteName}</span>
                </Link>
                <GoChevronRight className='text-white'/>
                <span className='text-[#C9B5E5] text-sm font-lato font-normal capitalize'>{routeName}</span>
            </div>
        </div>
    </section>
  )
}

export default BreadCrumbs