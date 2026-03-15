import React from 'react'
import HighlightText from '../../common/HighlightText'
import CTAButton from '../../common/Button'

const LearningGridArray = [
  {
    order: -1,
    heading: 'World-Class Learning for',
    highlightText: 'Anyone, Anywhere',
    description:
      'AcademyX partners with more than 275+ leading universities and companies to bring flexible, affordable, job-relevant online learning to individuals and organizations worldwide.',
    BtnText: 'Learn More',
    BtnLink: '/',
  },
  {
    order: 1,
    heading: 'Curriculum Based on Industry Needs',
    description:
      'Save time and money! Our curriculum is designed in collaboration with industry experts to align with current job market demands and emerging technologies.',
  },
  {
    order: 2,
    heading: 'Our Learning Methods',
    description:
      'AcademyX combines hands-on projects, live mentorship, and self-paced video lectures to create an immersive learning experience that sticks.',
  },
  {
    order: 3,
    heading: 'Certification',
    description:
      'Earn industry-recognized certificates upon course completion. Showcase your skills to employers with verifiable credentials on your profile.',
  },
  {
    order: 4,
    heading: `Rating "Auto-grading"`,
    description:
      'Get instant feedback on assignments and quizzes through our automated grading system. Track your progress in real time and focus on areas that need improvement.',
  },
  {
    order: 5,
    heading: 'Ready to Work',
    description:
      'Our courses include capstone projects and portfolio-building exercises so you graduate with real-world experience that employers value.',
  },
]
const LearningGrid = () => {
  return (
    <div className='grid mx-auto w-[350px] xl:w-fit grid-cols-1 xl:grid-cols-4 mb-12'>
      {LearningGridArray.map((card, i) => {
        return (
          <div
            key={i}
            className={`${i === 0 && 'xl:col-span-2 xl:h-[294px]'}  ${
              card.order % 2 === 1
                ? 'bg-richblack-700 h-[294px]'
                : card.order % 2 === 0
                ? 'bg-richblack-800 h-[294px]'
                : 'bg-transparent'
            } ${card.order === 3 && 'xl:col-start-2'}  `}
          >
            {card.order < 0 ? (
              <div className='xl:w-[90%] flex flex-col gap-3 pb-10 xl:pb-0'>
                <div className='text-4xl font-semibold '>
                  {card.heading}
                  <HighlightText text={card.highlightText} />
                </div>
                <p className='font-medium text-richblack-300'>
                  {card.description}
                </p>

                <div className='mt-2 w-fit'>
                  <CTAButton active={true} linkto={card.BtnLink}>
                    {card.BtnText}
                  </CTAButton>
                </div>
              </div>
            ) : (
              <div className='flex flex-col gap-8 p-8'>
                <h1 className='text-lg text-richblack-5'>{card.heading}</h1>

                <p className='font-medium text-richblack-300'>
                  {card.description}
                </p>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default LearningGrid
