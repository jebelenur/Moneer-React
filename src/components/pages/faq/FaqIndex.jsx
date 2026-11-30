import React from 'react'
import BreadCrumbs from '../../common/BreadCrumbs'
import FaqBody from './FaqBody'
import FaqContactForm from './FaqContactForm'

const FaqIndex = () => {
  return (
    <>
      <BreadCrumbs title="FAQ" routeName="FAQ" parentRouteUrl='/' parentRouteName='Home'/>  
      {/* <FaqBody/>  
      <FaqContactForm/> */}
    </>
  )
}

export default FaqIndex