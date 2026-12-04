import { section } from 'framer-motion/client'
import React, { useState } from 'react'
import Heading from '../../ui/Heading'
import { FaEnvelope, FaMapMarkedAlt, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'
import Para from '../../ui/Para'
import Input from '../../ui/Input'

const data = [
    {
        id: 1,
        icon: <FaEnvelope/>,
        iconColor: "#00C3B7",
        label: "Email",
        list: [
            "monnersupport@email.com",
            "monnerh@email.com"
        ]
    },
    {
        id: 2,
        icon: <FaPhone/>,
        iconColor: "#5F5FFF",
        label: "Call Us",
        list: [
            "(+1) 123-123-123",
            "(+1) 202-555-0134"
        ]
    },
    {
        id: 3,
        icon: <FaMapMarkerAlt/>,
        iconColor: "#FF5851",
        label: "Location",
        list: [
            "275 Jimmy Way",
            "Copperopolis, California(CA) , 95228"
        ]
    },
]

const ContactBody = () => {

    const inputStyle = `border border-[#C8C8C8] border-opacity-[73%] bg-[#F5F5F5] bg-opacity-[53%] rounded-[24px] py-2.5 px-4 font-normal font-lato text-base placeholder:text-gray_2 placeholder:font-lato w-full`

    const [formData, setformData] = useState({
            name: "",
            email: "",
            company: "",
            phone: "",
            brief: ""
        })
    
        const [Error, setError] = useState({
            name: "",
            email: "",
            company: "",
            phone: "",
            brief: ""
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
    <section className='py-25'>
        <div className="cotaniner">
            <div className='max-w-[825px] mx-auto grid grid-cols-3 gap-x-13 '>
                {
                    data.map((item,index)=>(
                        <div key={index} className='flex flex-col items-center '>
                            <div className={`size-20 rounded-full bg-white shadow-xl flex items-center justify-center [&>svg]:text-2xl `} style={{color: item.iconColor}}>
                                {item.icon}
                            </div>
                            <Heading text={item.label} variant='h3' className='font-montserrat font-bold text-xl text-black_2 mt-5' />
                            <ul className='mt-1.5'>
                                {
                                    item?.list.map((list, listindex)=>(
                                        <li key={listindex} className='font-lato text-base font-bold text-gray_2 text-center'>
                                            {list}
                                        </li>
                                    ))}
                            </ul>
                        </div>
                    ))}
            </div>
            <div className='mt-18 max-w-[725px] mx-auto '>
                <Heading text="We are ready to help grou your idea" variant='h3' className='font-montserrat font-bold text-[34px] text-black_2 text-center ' />
                <Para text="Ut feugiat dictum consequat. Aenean varius, augue malesuada eleifend faucibus" className="text-center mt-6" />
                <form onSubmit={handleSubmit} className='mt-7 grid grid-cols-2 gap-4'>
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
                        <div>
                            <Input onChange={handleChange} value={formData.company} name="company" type="text" placeholder="Company Name" className={inputStyle} />
                            {Error.company &&
                                <p className='text-red-500 font-lato font-bold text-sm mt-1 ml-1'>{Error.company}</p>
                            }
                        </div>
                        <div>
                            <Input onChange={handleChange} value={formData.phone} name="phone" type="text" placeholder="Phone Number" className={inputStyle} />
                            {Error.phone &&
                                <p className='text-red-500 font-lato font-bold text-sm mt-1 ml-1'>{Error.phone}</p>
                            }
                        </div>
                        <textarea onChange={handleChange} value={formData.brief} name="brief" placeholder='Tell about your project' className='w-full border border-[#C8C8C8] border-opacity-[73%] bg-[#F5F5F5] bg-opacity-[53%] rounded-[24px] py-2.5 px-4 font-normal font-lato text-base placeholder:text-gray_2 placeholder:font-lato min-h-[219px] col-span-2 capitalize' ></textarea>
                        <div className='col-span-2 flex justify-center'>
                            <button type="submit" value="Leave a Reply" className='bg-linear-(--formbtn-bg) font-montserrat text-white text-sm font-semibold py-4 px-21 inline-block rounded-[28px] cursor-pointer '> Send </button>

                        </div>
                </form>
            </div>
        </div>
    </section>
  )
}

export default ContactBody