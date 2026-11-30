import React from 'react'

const Input = ({type, onChange, placeholder, className, name, id, value, checked}) => {
  return (
    <input type={type} onChange={onChange} checked={checked} placeholder={placeholder} value={value} className={className} name={name} id={id} />
  )
}

export default Input