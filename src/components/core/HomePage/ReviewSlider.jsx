import React, { useEffect, useRef, useState } from 'react'
import { ratingsEndpoints } from '../../../services/apis'
import { apiConnector } from '../../../services/apiconnector'
import { FaStar } from 'react-icons/fa'

const ReviewSlider = () => {
  const [reviews, setReviews] = useState([])
  const scrollRef = useRef(null)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const { data } = await apiConnector(
          'GET',
          ratingsEndpoints.REVIEWS_DETAILS_API
        )
        if (data?.success) {
          setReviews(data.data)
        }
      } catch (error) {
      }
    }
    fetchReviews()
  }, [])

  // Auto-scroll effect
  useEffect(() => {
    if (reviews.length === 0 || isPaused) return

    const container = scrollRef.current
    if (!container) return

    const scrollSpeed = 1 // pixels per frame
    let animationId

    const scroll = () => {
      if (!container) return
      container.scrollLeft += scrollSpeed

      // Reset to start when reaching the end
      if (
        container.scrollLeft >=
        container.scrollWidth - container.clientWidth
      ) {
        container.scrollLeft = 0
      }

      animationId = requestAnimationFrame(scroll)
    }

    animationId = requestAnimationFrame(scroll)

    return () => cancelAnimationFrame(animationId)
  }, [reviews, isPaused])

  if (reviews.length === 0) return null

  // Duplicate reviews for seamless infinite scroll
  const displayReviews = [...reviews, ...reviews]

  return (
    <div className='w-11/12 max-w-maxContent mx-auto'>
      <div
        ref={scrollRef}
        className='flex gap-5 overflow-x-hidden py-4'
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {displayReviews.map((review, index) => (
          <div
            key={`${review._id}-${index}`}
            className='flex flex-col gap-3 min-w-[320px] max-w-[320px] bg-richblack-800 p-5 rounded-lg shadow-lg'
          >
            {/* User Info */}
            <div className='flex items-center gap-3'>
              <img
                src={
                  review?.user?.image ||
                  `https://api.dicebear.com/7.x/initials/svg?seed=${review?.user?.firstName} ${review?.user?.lastName}`
                }
                alt={`${review?.user?.firstName} ${review?.user?.lastName}`}
                className='h-10 w-10 rounded-full object-cover bg-richblack-700'
              />
              <div className='flex-1 min-w-0'>
                <p className='text-sm font-semibold text-richblack-5 truncate'>
                  {review?.user?.firstName} {review?.user?.lastName}
                </p>
                <p className='text-xs text-richblack-400 truncate'>
                  {review?.user?.email}
                </p>
              </div>
            </div>

            {/* Course Name */}
            <p className='text-xs font-medium text-caribbeangreen-300 truncate'>
              {review?.course?.courseName}
            </p>

            {/* Review Text */}
            <p className='text-sm text-richblack-100 line-clamp-4 flex-1'>
              {review?.review}
            </p>

            {/* Rating */}
            <div className='flex items-center gap-2 mt-auto pt-2 border-t border-richblack-700'>
              <span className='text-base font-bold text-yellow-50'>
                {review?.rating}.0
              </span>
              <div className='flex gap-0.5'>
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar
                    key={star}
                    className={`text-sm ${
                      star <= review?.rating
                        ? 'text-yellow-50'
                        : 'text-richblack-600'
                    }`}
                  />
                ))}
              </div>
              <span className='text-xs text-richblack-400 ml-auto'>
                Verified Learner
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ReviewSlider
