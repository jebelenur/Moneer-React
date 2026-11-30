import React, { useState } from 'react'
import Heading from '../../ui/Heading'
import Para from '../../ui/Para'
import { faqData } from '../../../dummyData/faqData'

const FaqBody = () => {

    const [activeTab, setActiveTab] = useState(faqData[0].tabKey)

  return (
    <section className='pt-[105px] pb-[35px]'>
        <div className="container">
            <Heading variant="h2" className='text-center font-montserrat font-bold text-[34px] text-black_2' text="Frequently Asked questions"/>
            <Para text="Nullam vestibulum, justo vitae varius interdum, nibh turpis eleifend tellus, sit amet porttitor orci erat vitae odio. Duis sapien metus, egestas rhoncus metus id, dignissim malesuada eros" className="text-center max-w-[775px] mx-auto mt-3"/>
            <div className='mt-10 flex gap-20 justify-center items-center'>
                {
                    faqData.map((item,index)=>(
                        <button key={index} onClick={() => setActiveTab(item.tabKey)} className={`text-lg font-montserrat font-bold capitalize cursor-pointer hover:text-blue_1 transition-all duration-300 relative after:absolute after:content-[""] after:bg-blue_1 after:w-0 after:h-0.5 after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:transition-all after:duration-300 hover:after:w-full ${activeTab === item.tabKey ? 'text-blue_1 after:w-full' : 'text-gray_2'}`}>{item.tabLabel}</button>
                ))}
            </div>
            <div className='mt-14 grid grid-cols-2 gap-y-9 gap-x-10'>
                {faqData.find((item)=> item.tabKey === activeTab)?.tabContent.map((contentitem,contentindex)=>(
                    <div key={contentindex}>
                        <Heading text={contentitem.title} variant='h4' className='text-base font-bold font-montserrat text-black_2'/>
                        <Para text={contentitem.content} className="mt-3"/>
                    </div>
                ))}
            </div>
        </div>
    </section>
  )
}

export default FaqBody