import React from 'react'
import logo from '../../assets/images/logo.png'
import Images from '../ui/Images'
import { Link } from 'react-router-dom'
import { FaAngleRight, FaEnvelope, FaPhone } from 'react-icons/fa'
import { FaLocationDot } from 'react-icons/fa6'
import Heading from '../ui/Heading'
import { footerUrl, recentNews } from '../../dummyData/footerURL'
import RecentNewsCard from '../common/RecentNewsCard'
import doubleuparrow from '../../assets/svg/doubleuparrow.svg'

const Footer = () => {

  const scrollToTop = ()=>{
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <footer className='py-16 lg:py-20 xl:py-24 2xl:py-[110px] bg-linear-(--footer-bg) relative'>
      <div className='container'>
        <div className='grid grid-cols-1 lg:grid-cols-[285px_auto_360px] xl:grid-cols-[285px_auto_400px] gap-y-10 max-md:gap-x-10 max-lg:gap-x-20 justify-between'>
          <div className=''>
            <Link to='/'>
              <Images src={logo} className=''/>
            </Link>
            <p className='mt-6 font-lato font-base text-white leading-7'>Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Proin commodo</p>
            <div className='mt-5 grid grid-cols-1 gap-y-4'>
              <div className='grid grid-cols-[16px_auto] gap-4'> 
                <FaEnvelope className='text-secondary' />
                <Link to="mailto:monnersupport@email.com" className='font-lato font-bold text-white leading-none tracking-[0.7px] inline-block'>
                  monnersupport@email.com
                </Link>
              </div>
              <div className='grid grid-cols-[16px_auto] gap-4'> 
                <FaPhone className='text-secondary mt-1' />
                <Link to="tel:123-123-123" className='font-lato font-bold text-white leading-none tracking-[0.7px] inline-block'>
                  (+1) 123-123-123
                </Link>
              </div>
              <div className='grid grid-cols-[16px_auto] gap-4'> 
                <FaLocationDot className='text-secondary mt-1' />
                <Link to="#" className='font-lato font-bold text-white leading-[25px] tracking-[0.7px] inline-block'>
                  <address className='not-italic'>
                    275 Jimmy Way Copperopolis, California(CA), 95228
                  </address>
                </Link>
              </div>
            </div>
          </div>
          <div>
            <Heading variant='h3' text="comapany" className='mt-2 font-montserrat leading-normal text-white font-bold text-2xl capitalize'/>
            <div className='mt-[33px] grid grid-cols-1 gap-y-[15px]'>
              {
                footerUrl.map((item)=>(
                <div key={item.id} className='flex gap-4 items-center'>
                  <div className='flex items-center gap-2 text-sm'>
                    <FaAngleRight className='text-white' />
                    <Link to={item.url} className='text-base font-bold font-lato text-white leading-6 tracking-[0.7px] capitalize'>
                      {item.label}
                    </Link>
                  </div>
                  {item.isHot &&
                    <span className='bg-poporange text-xs font-lato text-white uppercase inline-block py-1 px-3 rounded-[6px] font-blod tracking-[0.87px] '>hot!</span>
                  }
                </div>
              ))}
            </div>
          </div>
          <div className='sm:col-span-2 lg:col-span-1'>
            <Heading variant='h3' text="Recent news" className='mt-2 font-montserrat leading-normal text-white font-bold text-2xl capitalize'/>
            <div className='mt-[22px] grid md:grid-cols-2 lg:grid-cols-1 gap-y-[14px] gap-x-[10px]'>
              {
                recentNews.map((item)=>(
                  <RecentNewsCard key={item.id} title={item.title} url={item.url} publishDate={item.publishDate}/>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div onClick={scrollToTop} className='absolute left-1/2 -translate-x-1/2 bottom-3 inline-block cursor-pointer'>
        <Images src={doubleuparrow} alt="icon" />
      </div>
    </footer>
  )
}

export default Footer