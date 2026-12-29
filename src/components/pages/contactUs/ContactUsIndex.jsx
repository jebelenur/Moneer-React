import React from 'react'
import BreadCrumbs from '../../common/BreadCrumbs'
import ContactBody from './ContactBody'
import ContactSubscribe from './ContactSubscribe'

const ContactUsIndex = () => {
  return (
    <>
        <BreadCrumbs title="Contact Us" routeName="Contact Us" parentRouteName='Home' parentRouteUrl='/' />
        <ContactBody/>
        <ContactSubscribe/>
    </>
  )
}

export default ContactUsIndex