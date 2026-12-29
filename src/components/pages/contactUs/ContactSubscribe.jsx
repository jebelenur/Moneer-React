import React from 'react'
import contactsub from '../../../assets/images/contactsub.png'
import Images from '../../ui/Images'
import { FaAngleRight } from 'react-icons/fa'
import Input from '../../ui/Input'

const ContactSubscribe = () => {
    return (
        <section className="bg-[#F2F2FF] py-1.5">
            <div className="container">
                <div className="grid grid-cols-[574px_auto] gap-x-13 items-center justify-between">
                    <div>
                        <h2 className='font-montserrat text-[42px] font-bold text-[#000619] '>Maximize your blockchain investment</h2>
                        <div className="mt-9.5 max-w-[535px] grid grid-cols-2 gap-x-9 gap-y-5">
                            {
                                [0, 1].map((item, index) => (
                                    <div key={index} className="">
                                        <div className="grid grid-cols-[9px_auto] gap-x-2.75">
                                            <FaAngleRight className="text-[#1920E0] mt-1.5" />
                                            <h5 className="font-lato font-bold text-base leading-6.25 tracking-[0.7px] text-[#1920E0]">Build blockchain solutions independently</h5>
                                        </div>
                                        <p className="text-[#727272] font-lato text-base font-normal mt-1">Integer posuere fermentum pretium. Proin malesuada </p>
                                    </div>

                                ))
                            }
                        </div>
                        <div className="mt-11 border border-[#AEADAD] rounded-[25px] h-12.5 overflow-hidden flex justify-between items-center">
                            <Input type="text" placeholder="Your email" className="bg-transparent border-none focus:ring-0 h-full outline-none pl-10 pr-6 flex-1 font-lato font-normal font-base placeholder:text-[#727272] text-black_2" />
                            <button type="submit" value="Leave a Reply" className="bg-linear-(--formbtn-bg) text-white font-montserrat text-sm font-semibold h-full px-17 inline-block rounded-r-[28px] cursor-pointer">
                                Subscribe
                            </button>
                        </div>
                    </div>
                    <div>
                        <Images src={contactsub} alt="contact subscribe" className='' />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ContactSubscribe