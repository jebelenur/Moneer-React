import React from 'react'
import Heading from '../../ui/Heading'
import Input from '../../ui/Input'

const FaqContactForm = () => {

    const inputStyle = `border border-[#C8C8C8] border-opacity-[73%] bg-[#F5F5F5] bg-opacity-[53%] rounded-[24px] py-2.5 px-4 font-normal font-lato text-base placeholder:text-gray_2 placeholder:font-lato`

  return (
    <section className='pt-[105px] pb-[96px]'>
        <div className="container">
            <div className='grid grid-cols-[535px_auto] gap-x-[83px]'>
                <div>
                    <Heading variant='h3' text="Need More Answers?" className='text-blue_1 font-montserrat text-[42px] font-bold'/>
                    <form>
                        <textarea name="message" placeholder='Your Message' className='w-full border border-[#C8C8C8] border-opacity-[73%] bg-[#F5F5F5] bg-opacity-[53%] rounded-[24px] py-2.5 px-4 font-normal font-lato text-base placeholder:text-gray_2 placeholder:font-lato min-h-[219px] mt-4' ></textarea>
                        <div className='mt-4 grid grid-cols-2 gap-x-2.5'>
                            <Input name="name" type="text" placeholder="Your Name" className={inputStyle} />
                            <Input name="email" type="email" placeholder="Your Name" className={inputStyle} />
                        </div>
                        <div className='flex items-center mt-5.5 gap-2'>
                            <Input name="rememberme" type="checkbox" className='w-[18px] h-[18px] accent-[#979797] rounded-[4px] ' />
                            <label htmlFor="checkbox" className='text-base font-lto font-normal text-gray_2'>Remember Me</label>
                        </div>
                        <button type="submit" value="Leave a Reply" className='mt-6 bg-linear-(--formbtn-bg) font-montserrat text-white text-sm font-semibold py-4 px-[54px] inline-block rounded-[28px] cursor-pointer '> Leave a Reply </button>
                    </form>
                </div>
                <div></div>
            </div>
        </div>
    </section>
  )
}

export default FaqContactForm