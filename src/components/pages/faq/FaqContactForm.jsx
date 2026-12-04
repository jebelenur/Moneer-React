import React, { useState } from 'react'
import Heading from '../../ui/Heading'
import Input from '../../ui/Input'
import formshape from '../../../assets/images/formshape.webp'
import Images from '../../ui/Images'

const FaqContactForm = () => {
    
    const inputStyle = `border border-[#C8C8C8] border-opacity-[73%] bg-[#F5F5F5] bg-opacity-[53%] rounded-[24px] py-2.5 px-4 font-normal font-lato text-base placeholder:text-gray_2 placeholder:font-lato w-full`

    const [formData, setformData] = useState({
        name: "",
        email: "",
        message: "",
        rememberMe: ""
    })

    const [Error, setError] = useState({
        name: "",
        email: "",
        message: "",
        rememberMe: ""
    })

    const handleChange = (e)=>{
        const {name, value, type, checked} = e.target
        setformData((prev)=>({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }))
    }

    const handleSubmit = (e)=>{
        e.preventDefault()

        let emailRegex = "/^[A-Za-z0-9_%+'-]+(?:\.[A-Za-z0-9_%+'-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/"

        let newError = {
            name: "",
            email: "",
            message: "",
            rememberMe: ""
        }
        // name validation
        if(!formData.name.trim()){
            newError.name = "Name is required"
        }
        if(formData.name.length > 16){
            newError.name = "Name must be less than 16 characters"
        }
        // email validation
        if(!formData.email.trim()){
            newError.email = "Email is required"
        }else if (emailRegex.match(formData.email)){
            newError.email = "Valid Email required"
        }

        setError(newError)

        if(Object.values(newError).some((item)=> item !== "")){
            return
        }
        
        console.log(formData)
    }

  return (
    <section className='pt-14 lg:pt-[105px] pb-16 md:pt-20 2xl:pb-[180px] relative'>
        <Images src={formshape} className='hidden lg:inline absolute right-0 top-1/2 -translate-y-1/2 max-w-[450px] 2xl:max-w-[650px] max-h-[676px]' />
        <div className="container">
            <div className='grid grid-cols-1 lg:grid-cols-[535px_auto] gap-x-[83px]'>
                <div>
                    <Heading variant='h3' text="Need More Answers?" className='text-blue_1 font-montserrat text-2xl sm:text-3xl md:text-[42px] font-bold'/>
                    <form onSubmit={handleSubmit}>
                        <textarea onChange={handleChange} value={formData.message} name="message" placeholder='Your Message' className='w-full border border-[#C8C8C8] border-opacity-[73%] bg-[#F5F5F5] bg-opacity-[53%] rounded-[24px] py-2.5 px-4 font-normal font-lato text-base placeholder:text-gray_2 placeholder:font-lato min-h-[219px] mt-4' ></textarea>
                        <div className='mt-4 grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-2.5'>
                            <div>
                                <Input onChange={handleChange} value={formData.name} name="name" type="text" placeholder="Your Name" className={inputStyle} />
                                {Error.name &&
                                    <p className='text-red-500 font-lato font-bold text-sm mt-1 ml-1'>{Error.name}</p>
                                }
                            </div>
                            <div>
                                <Input onChange={handleChange} value={formData.email} name="email" type="email" placeholder="Your Email" className={inputStyle} />
                                {Error.email &&
                                    <p className='text-red-500 font-lato font-bold text-sm mt-1 ml-1'>{Error.email}</p>
                                }
                            </div>
                        </div>
                        <div className='flex items-center mt-5.5 gap-2'>
                            <Input name="rememberMe" onChange={handleChange} checked={formData.rememberMe} id="rememberMe" type="checkbox" className='w-[18px] h-[18px] accent-[#979797] rounded-[4px] ' />
                            <label htmlFor="checkbox" className='text-base font-lto font-normal text-gray_2'>Remember Me</label>
                        </div>
                        <button type="submit" value="Leave a Reply" className='mt-6 bg-linear-(--formbtn-bg) font-montserrat text-white text-sm font-semibold py-4 px-[54px] inline-block rounded-[28px] cursor-pointer '> Leave a Reply </button>
                    </form>
                </div>
            </div>
        </div>
    </section>
  )
}

export default FaqContactForm