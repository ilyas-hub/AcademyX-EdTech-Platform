import React from 'react'
import { HiChatBubbleLeftRight } from 'react-icons/hi2'
import { BsGlobeAmericas } from 'react-icons/bs'
import { IoCall } from 'react-icons/io5'

const contactDetails = [
  {
    icon: <HiChatBubbleLeftRight className='text-2xl' />,
    heading: 'Chat with Us',
    description: 'Our friendly team is here to help.',
    details: 'support@academyx.com',
  },
  {
    icon: <BsGlobeAmericas className='text-2xl' />,
    heading: 'Visit Us',
    description: 'Come and say hello at our office.',
    details: 'Andheri East, Mumbai, Maharashtra 400069',
  },
  {
    icon: <IoCall className='text-2xl' />,
    heading: 'Call Us',
    description: 'Mon - Fri from 9am to 6pm IST',
    details: '+91 98765 43210',
  },
]

const ContactDetails = () => {
  return (
    <div className='flex flex-col gap-6 rounded-xl bg-richblack-800 p-6 lg:p-8'>
      {contactDetails.map((item, index) => (
        <div key={index} className='flex flex-col gap-1'>
          <div className='flex items-center gap-3'>
            <span className='text-richblack-100'>{item.icon}</span>
            <h3 className='text-lg font-semibold text-richblack-5'>
              {item.heading}
            </h3>
          </div>
          <p className='text-sm text-richblack-200 pl-9'>
            {item.description}
          </p>
          <p className='text-sm font-medium text-richblack-100 pl-9'>
            {item.details}
          </p>
        </div>
      ))}
    </div>
  )
}

export default ContactDetails
