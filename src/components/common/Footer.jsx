import React from 'react'
import { FooterLink2 } from '../../data/footer-links'
import { FaFacebook, FaGoogle, FaTwitter, FaYoutube } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import Logo from '../../assets/Logo/Logo-Full-Light.svg'

const BottomFooter = ['Privacy Policy', 'Cookie Policy', 'Terms and Conditions']

const CompanyLinks = [
  { title: 'About', link: '/about' },
  { title: 'Contact', link: '/contact' },
  { title: 'Careers', link: '/about' },
]

const Resources = [
  { title: 'Articles', link: '/about' },
  { title: 'Blog', link: '/about' },
  { title: 'Cheat Sheets', link: '/about' },
  { title: 'Projects', link: '/about' },
  { title: 'Docs', link: '/about' },
  { title: 'Videos', link: '/about' },
]

const Plans = [
  { title: 'Paid memberships', link: '/about' },
  { title: 'For students', link: '/about' },
  { title: 'Business solutions', link: '/contact' },
]

const Community = [
  { title: 'Forums', link: '/about' },
  { title: 'Chapters', link: '/about' },
  { title: 'Events', link: '/about' },
]

const FooterLinkList = ({ items }) =>
  items.map((item, i) => (
    <div
      key={i}
      className='text-[14px] cursor-pointer hover:text-richblack-50 transition-all duration-200'
    >
      <Link to={item.link}>{item.title}</Link>
    </div>
  ))

const Footer = () => {
  return (
    <div className='bg-richblack-800'>
      <div className='relative flex items-center justify-between w-11/12 gap-8 mx-auto leading-6 lg:flex-row max-w-maxContent text-richblack-400 py-14'>
        <div className='border-b w-[100%] flex flex-col lg:flex-row pb-5 border-richblack-700'>
          {/* Section 1 - Company, Resources, Plans */}
          <div className='lg:w-[50%] flex flex-wrap flex-row justify-between lg:border-r lg:border-richblack-700 pl-3 lg:pr-5 gap-3'>
            <div className='w-[30%] flex flex-col gap-3 lg:w-[30%] mb-7 lg:pl-0'>
              <img src={Logo} alt='AcademyX' className='object-contain' />
              <h1 className='text-richblack-50 font-semibold text-[16px]'>
                Company
              </h1>
              <div className='flex flex-col gap-2'>
                <FooterLinkList items={CompanyLinks} />
              </div>
              <div className='flex gap-3 text-lg'>
                <FaFacebook />
                <FaGoogle />
                <FaTwitter />
                <FaYoutube />
              </div>
            </div>

            <div className='w-[48%] lg:w-[30%] mb-7 lg:pl-0'>
              <h1 className='text-richblack-50 font-semibold text-[16px]'>
                Resources
              </h1>
              <div className='flex flex-col gap-2 mt-2'>
                <FooterLinkList items={Resources} />
              </div>
              <h1 className='text-richblack-50 font-semibold text-[16px] mt-7'>
                Support
              </h1>
              <div className='text-[14px] cursor-pointer hover:text-richblack-50 transition-all duration-200 mt-2'>
                <Link to='/contact'>Help Center</Link>
              </div>
            </div>

            <div className='w-[48%] lg:w-[30%] mb-7 lg:pl-0'>
              <h1 className='text-richblack-50 font-semibold text-[16px]'>
                Plans
              </h1>
              <div className='flex flex-col gap-2 mt-2'>
                <FooterLinkList items={Plans} />
              </div>
              <h1 className='text-richblack-50 font-semibold text-[16px] mt-7'>
                Community
              </h1>
              <div className='flex flex-col gap-2 mt-2'>
                <FooterLinkList items={Community} />
              </div>
            </div>
          </div>

          {/* Section 2 - Subjects, Languages, Career */}
          <div className='lg:w-[50%] flex flex-wrap flex-row justify-between pl-3 lg:pl-5 gap-3'>
            {FooterLink2.map((ele, i) => (
              <div key={i} className='w-[48%] lg:w-[30%] mb-7 lg:pl-0'>
                <h1 className='text-richblack-50 font-semibold text-[16px]'>
                  {ele.title}
                </h1>
                <div className='flex flex-col gap-2 mt-2'>
                  {ele.links.map((link, index) => (
                    <div
                      key={index}
                      className='text-[14px] cursor-pointer hover:text-richblack-50 transition-all duration-200'
                    >
                      <Link to={link.link}>{link.title}</Link>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className='flex flex-row items-center justify-between w-11/12 mx-auto text-sm max-w-maxContent text-richblack-400 pb-14'>
        <div className='flex flex-col items-center justify-between w-full gap-3 lg:items-start lg:flex-row'>
          <div className='flex flex-row'>
            {BottomFooter.map((ele, i) => (
              <div
                key={i}
                className={`${
                  BottomFooter.length - 1 === i
                    ? ''
                    : 'border-r border-richblack-700 cursor-pointer hover:text-richblack-50 transition-all duration-200'
                } px-3`}
              >
                <Link to={`/${ele.split(' ').join('-').toLowerCase()}`}>
                  {ele}
                </Link>
              </div>
            ))}
          </div>
          <div className='text-center'>
            Made with ❤️ Shaikh Mohd ilyas © 2026 AcademyX-EdTech-Platform
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
