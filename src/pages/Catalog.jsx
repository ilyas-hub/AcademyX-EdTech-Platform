import React, { useEffect, useState } from 'react'
import Footer from '../components/common/Footer'
import { useParams, Link } from 'react-router-dom'
import { apiConnector } from '../services/apiconnector'
import { categories } from '../services/apis'
import { getCatalogaPageData } from '../services/operations/pageAndComponentData'
import CourseCard from '../components/core/Catalog/Course_Card'
import CourseSlider from '../components/core/Catalog/CourseSlider'
import { HiOutlineBookOpen, HiOutlineAcademicCap } from 'react-icons/hi2'

const Catalog = () => {
  const { catalogName } = useParams()
  const [active, setActive] = useState(1)
  const [catalogPageData, setCatalogPageData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const fetchCatalogData = async () => {
      setLoading(true)
      setNotFound(false)
      setCatalogPageData(null)

      try {
        // Fetch categories and find matching one
        const res = await apiConnector('GET', categories.CATEGORIES_API)
        const matchedCategory = res?.data?.data?.find(
          (ct) => ct.name.replace(/\//g, '-').split(' ').join('-').toLowerCase() === catalogName
        )

        if (!matchedCategory) {
          setNotFound(true)
          setLoading(false)
          return
        }

        // Fetch catalog page data
        const pageData = await getCatalogaPageData(matchedCategory._id)
        if (pageData) {
          setCatalogPageData(pageData)
        } else {
          setNotFound(true)
        }
      } catch (error) {
        setNotFound(true)
      }
      setLoading(false)
    }

    fetchCatalogData()
  }, [catalogName])

  // Loading state
  if (loading) {
    return (
      <div className='grid min-h-[calc(100vh-3.5rem)] place-items-center'>
        <div className='spinner'></div>
      </div>
    )
  }

  // Not found / empty state
  if (notFound || !catalogPageData?.success) {
    return (
      <>
        <div className='flex flex-col items-center justify-center min-h-[60vh] text-center px-4'>
          <div className='flex items-center justify-center w-20 h-20 rounded-full bg-richblack-800 mb-6'>
            <HiOutlineBookOpen className='text-4xl text-richblack-400' />
          </div>
          <h1 className='text-2xl font-bold text-richblack-5 mb-2'>
            Category Not Found
          </h1>
          <p className='text-richblack-300 max-w-md mb-6'>
            We couldn't find any courses in "{catalogName?.split('-').join(' ')}".
            This category may not exist yet or has no published courses.
          </p>
          <div className='flex gap-4'>
            <Link
              to='/'
              className='rounded-md bg-yellow-50 px-5 py-2.5 text-sm font-semibold text-richblack-900'
            >
              Go Home
            </Link>
            <Link
              to='/catalog/web-development'
              className='rounded-md bg-richblack-700 px-5 py-2.5 text-sm font-semibold text-richblack-100'
            >
              Browse Web Development
            </Link>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  const selectedCategory = catalogPageData?.data?.selectedCategory
  const differentCategory = catalogPageData?.data?.differentCategory
  const mostSellingCourses = catalogPageData?.data?.mostSellingCourses
  const hasCourses = selectedCategory?.courses?.length > 0

  return (
    <>
      {/* Hero Section */}
      <div className='box-content px-4 bg-richblack-800'>
        <div className='mx-auto flex min-h-[220px] max-w-maxContentTab flex-col justify-center gap-4 lg:max-w-maxContent'>
          <p className='text-sm text-richblack-300'>
            {`Home / Catalog / `}
            <span className='text-yellow-25'>{selectedCategory?.name}</span>
          </p>
          <p className='text-3xl text-richblack-5'>
            {selectedCategory?.name}
          </p>
          <p className='max-w-[870px] text-richblack-200'>
            {selectedCategory?.description}
          </p>
        </div>
      </div>

      {hasCourses ? (
        <>
          {/* Section 1 - Category courses */}
          <div className='box-content w-full px-4 py-12 mx-auto max-w-maxContentTab lg:max-w-maxContent'>
            <div className='section_heading'>Courses to get you started</div>
            <div className='flex my-4 text-sm border-b border-b-richblack-600'>
              <p
                className={`px-4 py-2 ${
                  active === 1
                    ? 'border-b border-b-yellow-25 text-yellow-25'
                    : 'text-richblack-50'
                } cursor-pointer`}
                onClick={() => setActive(1)}
              >
                Most Popular
              </p>
              <p
                className={`px-4 py-2 ${
                  active === 2
                    ? 'border-b border-b-yellow-25 text-yellow-25'
                    : 'text-richblack-50'
                } cursor-pointer`}
                onClick={() => setActive(2)}
              >
                New
              </p>
            </div>
            <div>
              <CourseSlider Courses={selectedCategory?.courses} />
            </div>
          </div>

          {/* Section 2 - Other category */}
          {differentCategory?.courses?.length > 0 && (
            <div className='box-content w-full px-4 py-12 mx-auto max-w-maxContentTab lg:max-w-maxContent'>
              <div className='section_heading'>
                Top courses in {differentCategory?.name}
              </div>
              <div className='py-8'>
                <CourseSlider Courses={differentCategory?.courses} />
              </div>
            </div>
          )}

          {/* Section 3 - Most selling */}
          {mostSellingCourses?.length > 0 && (
            <div className='box-content w-full px-4 py-12 mx-auto max-w-maxContentTab lg:max-w-maxContent'>
              <div className='section_heading'>Frequently Bought</div>
              <div className='py-8'>
                <div className='grid grid-cols-1 gap-6 lg:grid-cols-2'>
                  {mostSellingCourses.slice(0, 4).map((course, i) => (
                    <CourseCard course={course} key={i} Height={'h-[400px]'} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        // Empty state — category exists but no courses
        <div className='flex flex-col items-center justify-center py-20 px-4'>
          <div className='flex items-center justify-center w-20 h-20 rounded-full bg-richblack-800 mb-6'>
            <HiOutlineAcademicCap className='text-4xl text-richblack-400' />
          </div>
          <h2 className='text-xl font-semibold text-richblack-5 mb-2'>
            No courses available yet
          </h2>
          <p className='text-richblack-300 text-center max-w-md mb-6'>
            We're working on adding courses to {selectedCategory?.name}.
            Check back soon or explore other categories.
          </p>
          <Link
            to='/'
            className='rounded-md bg-yellow-50 px-5 py-2.5 text-sm font-semibold text-richblack-900'
          >
            Explore Other Courses
          </Link>
        </div>
      )}

      <Footer />
    </>
  )
}

export default Catalog
