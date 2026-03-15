import React from 'react'
import Footer from '../components/common/Footer'

const PrivacyPolicy = () => {
  return (
    <>
      <div className='w-11/12 max-w-maxContent mx-auto py-16 text-richblack-5'>
        <h1 className='text-4xl font-bold mb-2'>Privacy Policy</h1>
        <p className='text-sm text-richblack-300 mb-10'>
          Last updated: March 1, 2026
        </p>

        <div className='flex flex-col gap-8 text-richblack-100 text-[15px] leading-7'>
          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              1. Introduction
            </h2>
            <p>
              AcademyX ("we," "our," or "us") is committed to protecting your
              privacy. This Privacy Policy explains how we collect, use,
              disclose, and safeguard your information when you use our online
              learning platform at academyx.com, including our website, mobile
              applications, and related services (collectively, the "Platform").
            </p>
            <p className='mt-2'>
              By accessing or using the Platform, you agree to the terms of this
              Privacy Policy. If you do not agree with our policies, please do
              not use the Platform.
            </p>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              2. Information We Collect
            </h2>
            <h3 className='text-base font-medium text-richblack-25 mb-2'>
              2.1 Information You Provide
            </h3>
            <ul className='list-disc pl-6 space-y-1'>
              <li>
                <strong>Account Information:</strong> When you register, we
                collect your first name, last name, email address, password, and
                account type (Student or Instructor).
              </li>
              <li>
                <strong>Profile Information:</strong> You may optionally provide
                your gender, date of birth, about section, contact number, and
                profile picture.
              </li>
              <li>
                <strong>Payment Information:</strong> When you purchase courses,
                we collect payment details processed securely through our
                third-party payment processor, Razorpay. We do not store your
                full credit card or debit card numbers on our servers.
              </li>
              <li>
                <strong>Course Content:</strong> If you are an instructor, we
                collect course materials, videos, descriptions, and other content
                you upload to the Platform.
              </li>
              <li>
                <strong>Communications:</strong> When you contact us through our
                contact form or email, we collect the contents of your message,
                your email address, and any other information you provide.
              </li>
            </ul>

            <h3 className='text-base font-medium text-richblack-25 mt-4 mb-2'>
              2.2 Information Collected Automatically
            </h3>
            <ul className='list-disc pl-6 space-y-1'>
              <li>
                <strong>Usage Data:</strong> We collect information about your
                interactions with the Platform, including courses viewed,
                lectures completed, time spent on content, and course progress.
              </li>
              <li>
                <strong>Device Information:</strong> We collect device type,
                operating system, browser type, IP address, and unique device
                identifiers.
              </li>
              <li>
                <strong>Cookies and Tracking:</strong> We use cookies and similar
                technologies to maintain your session, remember preferences, and
                analyze Platform usage. See our Cookie Policy for more details.
              </li>
            </ul>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              3. How We Use Your Information
            </h2>
            <p>We use the information we collect to:</p>
            <ul className='list-disc pl-6 space-y-1 mt-2'>
              <li>Create and manage your account</li>
              <li>
                Process transactions and send related information, including
                purchase confirmations and invoices
              </li>
              <li>
                Provide, maintain, and improve the Platform and its features
              </li>
              <li>
                Track your course progress and provide personalized learning
                recommendations
              </li>
              <li>
                Send you technical notices, updates, security alerts, and
                administrative messages
              </li>
              <li>
                Respond to your comments, questions, and customer service
                requests
              </li>
              <li>
                Monitor and analyze trends, usage, and activities on the Platform
              </li>
              <li>
                Detect, prevent, and address fraud, abuse, and technical issues
              </li>
              <li>
                Comply with legal obligations and enforce our Terms of Service
              </li>
            </ul>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              4. Sharing of Information
            </h2>
            <p>
              We do not sell your personal information. We may share your
              information in the following circumstances:
            </p>
            <ul className='list-disc pl-6 space-y-1 mt-2'>
              <li>
                <strong>With Instructors:</strong> If you enroll in a course,
                the instructor may see your name, profile picture, and course
                progress to provide support and feedback.
              </li>
              <li>
                <strong>Service Providers:</strong> We share information with
                third-party vendors who perform services on our behalf,
                including Razorpay (payments), Cloudinary (media hosting), and
                email delivery services.
              </li>
              <li>
                <strong>Legal Requirements:</strong> We may disclose information
                if required by law, regulation, legal process, or governmental
                request.
              </li>
              <li>
                <strong>Business Transfers:</strong> In connection with a
                merger, acquisition, or sale of assets, your information may be
                transferred as part of that transaction.
              </li>
              <li>
                <strong>With Your Consent:</strong> We may share information for
                any other purpose with your explicit consent.
              </li>
            </ul>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              5. Data Security
            </h2>
            <p>
              We implement appropriate technical and organizational measures to
              protect your personal information, including:
            </p>
            <ul className='list-disc pl-6 space-y-1 mt-2'>
              <li>Encryption of passwords using bcrypt hashing</li>
              <li>
                Secure HTTPS connections for all data transmission
              </li>
              <li>
                JWT-based authentication with secure, HTTP-only cookies
              </li>
              <li>Rate limiting to prevent brute-force attacks</li>
              <li>Input sanitization to prevent injection attacks</li>
              <li>
                Regular security assessments and vulnerability scanning
              </li>
            </ul>
            <p className='mt-2'>
              While we strive to protect your information, no method of
              transmission over the Internet or electronic storage is 100%
              secure. We cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              6. Data Retention
            </h2>
            <p>
              We retain your personal information for as long as your account is
              active or as needed to provide you services. If you delete your
              account, we will delete or anonymize your personal information
              within 30 days, except where we are required to retain it for
              legal, accounting, or reporting obligations.
            </p>
            <p className='mt-2'>
              Course progress data and completion certificates are retained
              indefinitely to allow you to access your learning records at any
              time.
            </p>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              7. Your Rights
            </h2>
            <p>
              Depending on your location, you may have the following rights
              regarding your personal data:
            </p>
            <ul className='list-disc pl-6 space-y-1 mt-2'>
              <li>
                <strong>Access:</strong> Request a copy of the personal data we
                hold about you.
              </li>
              <li>
                <strong>Correction:</strong> Update or correct inaccurate
                personal data through your account settings.
              </li>
              <li>
                <strong>Deletion:</strong> Request deletion of your account and
                associated data through the Settings page.
              </li>
              <li>
                <strong>Data Portability:</strong> Request a machine-readable
                copy of your data.
              </li>
              <li>
                <strong>Opt-Out:</strong> Unsubscribe from marketing
                communications at any time using the link in our emails.
              </li>
            </ul>
            <p className='mt-2'>
              To exercise any of these rights, please contact us at{' '}
              <span className='text-yellow-50'>privacy@academyx.com</span>.
            </p>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              8. Children's Privacy
            </h2>
            <p>
              The Platform is not intended for children under the age of 13. We
              do not knowingly collect personal information from children under
              13. If we discover that we have collected information from a child
              under 13, we will delete it immediately.
            </p>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              9. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. We will
              notify you of any material changes by posting the new policy on
              this page and updating the "Last updated" date. Your continued use
              of the Platform after changes are posted constitutes your
              acceptance of the revised policy.
            </p>
          </section>

          <section>
            <h2 className='text-xl font-semibold text-richblack-5 mb-3'>
              10. Contact Us
            </h2>
            <p>
              If you have any questions about this Privacy Policy or our data
              practices, please contact us at:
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

export default PrivacyPolicy
