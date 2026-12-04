import React from 'react'
import BreadCrumbs from '../../common/BreadCrumbs'
import ContactBody from './ContactBody'

const ContactUsIndex = () => {
  return (
    <>
        <BreadCrumbs title="Contact Us" routeName="Contact Us" parentRouteName='Home' parentRouteUrl='/' />
        <ContactBody/>
    </>
  )
}

export default ContactUsIndex