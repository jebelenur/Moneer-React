import React from 'react'

const Input = ({type, onChange, placeholder, className, name, id}) => {
  return (
    <input type={type} onChange={onChange} placeholder={placeholder} className={className} name={name} id={id} />
  )
}

export default Input