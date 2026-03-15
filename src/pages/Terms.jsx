import React from 'react'
import Footer from '../components/common/Footer'

const Terms = () => {
  return (
    <>
      <div className='w-11/12 max-w-maxContent mx-auto py-16 text-richblack-5'>
        <h1 className='text-4xl font-bold mb-2'>Terms and Conditions</h1>
        <p className='text-sm text-richblack-300 mb-10'>
          Last updated: March 1, 2026
        </p>

        <div className='flex flex-col gap-8 text-richblack-100 text-[15px] leading-7'>
          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing and using the AcademyX platform ("Platform"), you
              agree to be bound by these Terms of Service ("Terms"). If you do
              not agree to these Terms, you must not access or use the
              Platform. These Terms constitute a legally binding agreement
              between you and AcademyX.
            </p>
            <p className='mt-2'>
              We reserve the right to modify these Terms at any time. We will
              notify you of material changes by posting the updated Terms on
              the Platform and updating the "Last updated" date. Your
              continued use of the Platform after any changes constitutes
              acceptance of the revised Terms.
            </p>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              2. Account Registration
            </h2>
            <ul className='list-disc pl-6 space-y-2'>
              <li>
                You must be at least 13 years old to create an account on the
                Platform. Users between 13 and 18 years of age must have
                parental or guardian consent.
              </li>
              <li>
                You must provide accurate, current, and complete information
                during registration and keep your account information updated.
              </li>
              <li>
                You are responsible for maintaining the confidentiality of your
                account credentials and for all activities that occur under
                your account.
              </li>
              <li>
                You must immediately notify us of any unauthorized use of your
                account or any other security breach at support@academyx.com.
              </li>
              <li>
                We reserve the right to suspend or terminate accounts that
                violate these Terms, contain false information, or engage in
                fraudulent activity.
              </li>
            </ul>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              3. Student Terms
            </h2>
            <h3 className='text-base font-medium text-richblack-25 mb-2'>
              3.1 Course Enrollment and Access
            </h3>
            <ul className='list-disc pl-6 space-y-1'>
              <li>
                When you purchase a course, you receive a limited,
                non-exclusive, non-transferable license to access and view the
                course content for your personal, non-commercial, educational
                use.
              </li>
              <li>
                Course access is granted indefinitely from the date of
                purchase, subject to the course remaining available on the
                Platform.
              </li>
              <li>
                You may not share your account or course access with others,
                download course content for redistribution, or use course
                materials for commercial purposes without explicit written
                consent.
              </li>
            </ul>

            <h3 className='text-base font-medium text-richblack-25 mt-4 mb-2'>
              3.2 Payments and Refunds
            </h3>
            <ul className='list-disc pl-6 space-y-1'>
              <li>
                All payments are processed securely through Razorpay. Prices
                are listed in Indian Rupees (INR) and include applicable taxes.
              </li>
              <li>
                You may request a full refund within 7 days of purchase if you
                have completed less than 20% of the course content. Refund
                requests can be submitted through your account settings or by
                contacting support@academyx.com.
              </li>
              <li>
                Refunds will be processed within 5-10 business days and
                credited to the original payment method.
              </li>
              <li>
                We reserve the right to deny refund requests that appear to
                abuse our refund policy.
              </li>
            </ul>

            <h3 className='text-base font-medium text-richblack-25 mt-4 mb-2'>
              3.3 Reviews and Ratings
            </h3>
            <ul className='list-disc pl-6 space-y-1'>
              <li>
                You may submit ratings and reviews for courses you have
                enrolled in. Reviews must be honest, relevant, and based on
                your genuine experience with the course.
              </li>
              <li>
                You must not submit fake reviews, post offensive or
                defamatory content, or use reviews to promote unrelated
                products or services.
              </li>
              <li>
                We reserve the right to remove reviews that violate these
                guidelines.
              </li>
            </ul>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              4. Instructor Terms
            </h2>
            <h3 className='text-base font-medium text-richblack-25 mb-2'>
              4.1 Course Creation
            </h3>
            <ul className='list-disc pl-6 space-y-1'>
              <li>
                As an instructor, you are responsible for the content,
                quality, and accuracy of your courses. All content must be
                original or properly licensed for use on the Platform.
              </li>
              <li>
                You must not upload content that infringes on intellectual
                property rights, contains malware, or violates any applicable
                laws or regulations.
              </li>
              <li>
                Course content must meet our quality standards, including
                clear audio, reasonable video quality, and well-structured
                curriculum.
              </li>
            </ul>

            <h3 className='text-base font-medium text-richblack-25 mt-4 mb-2'>
              4.2 Revenue and Payments
            </h3>
            <ul className='list-disc pl-6 space-y-1'>
              <li>
                Instructors receive 70% of the net revenue from each course
                sale (after payment processing fees and applicable taxes).
              </li>
              <li>
                Earnings are calculated monthly and paid out by the 15th of
                the following month, provided the minimum payout threshold of
                INR 1,000 is met.
              </li>
              <li>
                Instructors are responsible for reporting their earnings and
                paying applicable taxes in their jurisdiction.
              </li>
            </ul>

            <h3 className='text-base font-medium text-richblack-25 mt-4 mb-2'>
              4.3 Intellectual Property
            </h3>
            <p>
              You retain ownership of the content you create and upload to
              the Platform. By publishing a course, you grant AcademyX a
              worldwide, non-exclusive, royalty-free license to host,
              distribute, display, and promote your content on the Platform
              and in marketing materials. This license terminates when you
              remove your content from the Platform.
            </p>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              5. Prohibited Conduct
            </h2>
            <p>You agree not to:</p>
            <ul className='list-disc pl-6 space-y-1 mt-2'>
              <li>
                Use the Platform for any illegal, unauthorized, or harmful
                purpose
              </li>
              <li>
                Attempt to gain unauthorized access to other user accounts,
                the Platform's systems, or networks
              </li>
              <li>
                Upload viruses, malware, or any other malicious code
              </li>
              <li>
                Scrape, crawl, or use automated means to access the Platform
                or extract data without written permission
              </li>
              <li>
                Reproduce, distribute, publicly display, or create derivative
                works from course content without authorization
              </li>
              <li>
                Harass, threaten, or intimidate other users, instructors, or
                AcademyX staff
              </li>
              <li>
                Interfere with or disrupt the Platform's infrastructure or
                other users' experience
              </li>
              <li>
                Create multiple accounts for fraudulent purposes, including
                exploiting promotions or circumventing restrictions
              </li>
              <li>
                Use the Platform to send spam, unsolicited messages, or
                promotional content
              </li>
            </ul>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              6. Intellectual Property
            </h2>
            <p>
              The Platform, including its design, logo, text, graphics,
              interfaces, and code (excluding user-generated content), is
              owned by AcademyX and is protected by copyright, trademark, and
              other intellectual property laws. You may not copy, modify,
              distribute, or reverse-engineer any part of the Platform without
              our prior written consent.
            </p>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              7. Disclaimers
            </h2>
            <ul className='list-disc pl-6 space-y-2'>
              <li>
                The Platform and all content are provided on an "as is" and
                "as available" basis without warranties of any kind, either
                express or implied.
              </li>
              <li>
                We do not guarantee that courses will meet your specific
                learning objectives, lead to employment, or result in any
                particular outcome.
              </li>
              <li>
                We are not responsible for the accuracy, completeness, or
                reliability of any content posted by instructors or other
                users.
              </li>
              <li>
                We do not guarantee uninterrupted, secure, or error-free
                access to the Platform.
              </li>
            </ul>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              8. Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by applicable law, AcademyX and
              its directors, employees, partners, and affiliates shall not be
              liable for any indirect, incidental, special, consequential, or
              punitive damages, including but not limited to loss of profits,
              data, or goodwill, arising out of or in connection with your use
              of the Platform.
            </p>
            <p className='mt-2'>
              Our total aggregate liability for any claims arising from or
              related to these Terms or the Platform shall not exceed the
              amount you paid to us in the 12 months preceding the claim.
            </p>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              9. Account Termination
            </h2>
            <p>
              You may delete your account at any time through the Settings
              page. Upon deletion, your profile, course progress, and
              personal data will be permanently removed within 30 days.
            </p>
            <p className='mt-2'>
              We may suspend or terminate your account immediately, without
              prior notice, if you breach these Terms, engage in fraudulent
              activity, or if we are required to do so by law.
            </p>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              10. Governing Law and Disputes
            </h2>
            <p>
              These Terms shall be governed by and construed in accordance
              with the laws of India, without regard to conflict of law
              principles. Any disputes arising from these Terms or the
              Platform shall be subject to the exclusive jurisdiction of the
              courts in Mumbai, Maharashtra, India.
            </p>
            <p className='mt-2'>
              Before filing any legal claim, you agree to first attempt to
              resolve the dispute informally by contacting us at
              legal@academyx.com. If the dispute is not resolved within 30
              days, either party may proceed with formal legal action.
            </p>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              11. Contact Us
            </h2>
            <p>
              If you have any questions about these Terms, please contact us
              at:
            </p>
            <div className='mt-3 bg-richblack-800 p-4 rounded-lg'>
              <p className='font-semibold text-richblack-5'>AcademyX</p>
              <p>Email: legal@academyx.com</p>
              <p>Support: support@academyx.com</p>
              <p>Address: Andheri East, Mumbai, Maharashtra 400069, India</p>
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Terms
