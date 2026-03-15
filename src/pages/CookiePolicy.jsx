import React from 'react'
import Footer from '../components/common/Footer'

const CookiePolicy = () => {
  return (
    <>
      <div className='w-11/12 max-w-maxContent mx-auto py-16 text-richblack-5'>
        <h1 className='text-4xl font-bold mb-2'>Cookie Policy</h1>
        <p className='text-sm text-richblack-300 mb-10'>
          Last updated: March 1, 2026
        </p>

        <div className='flex flex-col gap-8 text-richblack-100 text-[15px] leading-7'>
          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              1. What Are Cookies
            </h2>
            <p>
              Cookies are small text files that are stored on your device
              (computer, tablet, or mobile) when you visit a website. They are
              widely used to make websites work more efficiently, provide a
              better user experience, and give website owners useful
              information about how their site is being used.
            </p>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              2. How We Use Cookies
            </h2>
            <p>
              AcademyX uses cookies and similar technologies for the following
              purposes:
            </p>

            <div className='mt-4 space-y-4'>
              <div className='bg-richblack-800 p-4 rounded-lg'>
                <h3 className='font-semibold text-richblack-5 mb-1'>
                  Essential Cookies
                </h3>
                <p className='text-sm'>
                  These cookies are necessary for the Platform to function
                  properly. They enable core functionality such as user
                  authentication, session management, and security features.
                  Without these cookies, you cannot use the Platform.
                </p>
                <div className='mt-2 text-xs text-richblack-300'>
                  <p>
                    <strong>token</strong> — Stores your authentication session
                    (HTTP-only, secure, expires in 3 days)
                  </p>
                </div>
              </div>

              <div className='bg-richblack-800 p-4 rounded-lg'>
                <h3 className='font-semibold text-richblack-5 mb-1'>
                  Functional Cookies
                </h3>
                <p className='text-sm'>
                  These cookies remember your preferences and choices to
                  provide a more personalized experience. They may store your
                  preferred language, theme settings, or recently viewed
                  courses.
                </p>
              </div>

              <div className='bg-richblack-800 p-4 rounded-lg'>
                <h3 className='font-semibold text-richblack-5 mb-1'>
                  Analytics Cookies
                </h3>
                <p className='text-sm'>
                  These cookies help us understand how visitors interact with
                  the Platform by collecting and reporting information
                  anonymously. This helps us improve the Platform's
                  performance and user experience.
                </p>
              </div>

              <div className='bg-richblack-800 p-4 rounded-lg'>
                <h3 className='font-semibold text-richblack-5 mb-1'>
                  Performance Cookies
                </h3>
                <p className='text-sm'>
                  These cookies collect information about how you use the
                  Platform, such as which pages you visit most often and
                  whether you receive error messages. This data is used to
                  optimize the Platform and ensure it runs smoothly.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              3. Local Storage
            </h2>
            <p>
              In addition to cookies, we use browser local storage to store
              certain information on your device:
            </p>
            <ul className='list-disc pl-6 space-y-1 mt-2'>
              <li>
                <strong>Authentication Token:</strong> Your login session token
                is stored in local storage to keep you signed in across page
                refreshes and browser sessions.
              </li>
              <li>
                <strong>User Preferences:</strong> Your display preferences and
                recently accessed content may be stored locally for faster
                access.
              </li>
            </ul>
            <p className='mt-2'>
              Local storage data persists until you clear your browser data or
              log out of your account.
            </p>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              4. Third-Party Cookies
            </h2>
            <p>
              Some cookies on our Platform are set by third-party services we
              use:
            </p>
            <ul className='list-disc pl-6 space-y-1 mt-2'>
              <li>
                <strong>Razorpay:</strong> Our payment processor may set
                cookies to process transactions securely and prevent fraud.
              </li>
              <li>
                <strong>Cloudinary:</strong> Our media hosting provider may set
                cookies to optimize the delivery of images and videos.
              </li>
              <li>
                <strong>Google Analytics:</strong> We use Google Analytics to
                understand how users interact with the Platform. Google may set
                cookies to collect anonymous usage data.
              </li>
            </ul>
            <p className='mt-2'>
              We do not control third-party cookies. Please refer to the
              respective third party's privacy policy for more information
              about their cookie practices.
            </p>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              5. Managing Cookies
            </h2>
            <p>
              You can control and manage cookies in several ways. Please note
              that removing or blocking certain cookies may impact your
              experience on the Platform:
            </p>
            <ul className='list-disc pl-6 space-y-1 mt-2'>
              <li>
                <strong>Browser Settings:</strong> Most browsers allow you to
                view, manage, and delete cookies through their settings. You
                can usually find these under "Privacy" or "Security" settings.
              </li>
              <li>
                <strong>Clearing Data:</strong> You can clear all cookies and
                local storage data by clearing your browser's browsing data.
                Note that this will sign you out of the Platform.
              </li>
              <li>
                <strong>Opting Out of Analytics:</strong> You can opt out of
                Google Analytics by installing the{' '}
                <span className='text-yellow-50'>
                  Google Analytics Opt-out Browser Add-on
                </span>
                .
              </li>
            </ul>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              6. Updates to This Policy
            </h2>
            <p>
              We may update this Cookie Policy from time to time to reflect
              changes in the cookies we use or for operational, legal, or
              regulatory reasons. We encourage you to review this page
              periodically to stay informed about our cookie practices.
            </p>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              7. Contact Us
            </h2>
            <p>
              If you have any questions about our use of cookies, please
              contact us at:
            </p>
            <div className='mt-3 bg-richblack-800 p-4 rounded-lg'>
              <p className='font-semibold text-richblack-5'>AcademyX</p>
              <p>Email: privacy@academyx.com</p>
              <p>Address: Andheri East, Mumbai, Maharashtra 400069, India</p>
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default CookiePolicy
