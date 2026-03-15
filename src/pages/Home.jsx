import React from 'react'
import { FaArrowRight } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import HighlightText from '../components/common/HighlightText'
import CTAButton from '../components/common/Button'
import Banner from '../assets/Images/banner.mp4'
import CodeBlocks from '../components/core/HomePage/CodeBlocks'
import ExploreMore from '../components/core/HomePage/ExploreMore'
import TimelineSection from '../components/core/HomePage/TimelineSection'
import InstructorSection from '../components/core/HomePage/InstructorSection'
import Footer from '../components/common/Footer'
import LearningLanguageSection from '../components/core/HomePage/LearningLanguageSection'
import ReviewSlider from '../components/core/HomePage/ReviewSlider'

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className='relative flex flex-col items-center justify-between w-11/12 gap-6 mx-auto text-white max-w-maxContent'>
        {/* Become an Instructor Badge */}
        <Link to={'/signup'} className='mt-12'>
          <div className='group mx-auto w-fit rounded-full border border-richblack-600 bg-richblack-800 px-6 py-2 text-sm text-richblack-200 transition-all duration-200 hover:bg-richblack-700 hover:text-richblack-5 hover:border-richblack-500'>
            <div className='flex items-center gap-2'>
              <span>Become an Instructor</span>
              <FaArrowRight className='text-xs transition-transform group-hover:translate-x-1' />
            </div>
          </div>
        </Link>

        {/* Heading */}
        <div className='text-4xl font-semibold text-center mt-2'>
          Empower Your Future with
          <HighlightText text={'Coding Skills'} />
        </div>

        {/* Sub Heading */}
        <div className='w-[90%] text-center text-base font-normal text-richblack-300 max-w-3xl'>
          With our online coding courses, you can learn at your own pace, from
          anywhere in the world, and get access to a wealth of resources,
          including hands-on projects, quizzes, and personalized feedback from
          instructors.
        </div>

        {/* CTA Buttons */}
        <div className='flex flex-row mt-4 gap-5'>
          <CTAButton active={true} linkto={'/signup'}>
            Learn More
          </CTAButton>
          <CTAButton active={false} linkto={'/login'}>
            Book a Demo
          </CTAButton>
        </div>

        {/* Video */}
        <div className='my-6 w-full max-w-4xl mx-auto shadow-[10px_-5px_50px_-5px] shadow-blue-200 rounded-lg overflow-hidden'>
          <video
            className='w-full shadow-[20px_20px_rgba(255,255,255)]'
            muted
            loop
            autoPlay
          >
            <source src={Banner} type='video/mp4' />
          </video>
        </div>

        {/* Code Section 1 */}
        <div>
          <CodeBlocks
            position={'lg:flex-row'}
            heading={
              <div className='text-4xl font-semibold'>
                Unlock your
                <HighlightText text={'coding potential'} /> with our online
                courses.
              </div>
            }
            subheading={
              'Our courses are designed and taught by industry experts who have years of experience in coding and are passionate about sharing their knowledge with you.'
            }
            ctabtn1={{
              btnText: 'Try it Yourself',
              link: '/signup',
              active: true,
            }}
            ctabtn2={{
              btnText: 'Learn More',
              link: '/signup',
              active: false,
            }}
            codeColor={'text-yellow-25'}
            codeblock={`<!DOCTYPE html>\n <html lang="en">\n<head>\n<title>This is myPage</title>\n</head>\n<body>\n<h1><a href="/">Header</a></h1>\n<nav> <a href="/one">One</a> <a href="/two">Two</a> <a href="/three">Three</a>\n</nav>\n</body>`}
            backgroundGradient={<div className='absolute codeblock1'></div>}
          />
        </div>

        {/* Code Section 2 */}
        <div>
          <CodeBlocks
            position={'lg:flex-row-reverse'}
            heading={
              <div className='w-[100%] text-4xl font-semibold lg:w-[50%]'>
                Start
                <HighlightText text={'coding in seconds'} />
              </div>
            }
            subheading={
              "Go ahead, give it a try. Our hands-on learning environment means you'll be writing real code from your very first lesson."
            }
            ctabtn1={{
              btnText: 'Continue Lesson',
              link: '/signup',
              active: true,
            }}
            ctabtn2={{
              btnText: 'Learn More',
              link: '/signup',
              active: false,
            }}
            codeColor={'text-white'}
            codeblock={`import React from "react";\n import CTAButton from "./Button";\nimport TypeAnimation from "react-type";\nimport { FaArrowRight } from "react-icons/fa";\n\nconst Home = () => {\nreturn (\n<div>Home</div>\n)\n}\nexport default Home;`}
            backgroundGradient={<div className='absolute codeblock2'></div>}
          />
        </div>
        <ExploreMore />
      </div>

      {/* Section 2 */}
      <div className='bg-pure-greys-5 text-richblack-700'>
        <div className='homepage_bg h-[320px]'>
          <div className='flex flex-col items-center justify-between w-11/12 gap-8 mx-auto max-w-maxContent'>
            <div className='lg:h-[150px]'></div>
            <div className='flex flex-row text-white gap-7 lg:mt-8'>
              <CTAButton active={true} linkto={'/signup'}>
                <div className='flex items-center gap-2'>
                  Explore Full Catalog
                  <FaArrowRight />
                </div>
              </CTAButton>
              <CTAButton active={false} linkto={'/login'}>
                Learn More
              </CTAButton>
            </div>
          </div>
        </div>
        <div className='flex flex-col items-center justify-between w-11/12 gap-8 mx-auto max-w-maxContent'>
          <div className='mb-10 mt-[-100px] flex flex-col justify-between gap-7 lg:mt-20 lg:flex-row lg:gap-0'>
            <div className='text-4xl font-semibold lg:w-[45%]'>
              Get the skills you need for a{' '}
              <HighlightText text={'job that is in demand.'} />
            </div>
            <div className='flex flex-col items-start gap-10 lg:w-[40%]'>
              <div className='text-[16px]'>
                The modern AcademyX dictates its own terms. Today, to be a
                competitive specialist requires more than professional skills.
              </div>
              <CTAButton active={true} linkto={'/signup'}>
                <div>Learn More</div>
              </CTAButton>
            </div>
          </div>
          <TimelineSection />
          <LearningLanguageSection />
        </div>
      </div>

      {/* Section 3 */}
      <div className='relative flex flex-col items-center justify-center w-11/12 gap-8 mx-auto my-20 text-white max-w-maxContent bg-richblack-900'>
        <InstructorSection />
        <h1 className='mt-8 text-4xl font-semibold text-center'>
          Reviews from other learners
        </h1>
        <ReviewSlider />
      </div>

      <Footer />
    </div>
  )
}

export default Home
