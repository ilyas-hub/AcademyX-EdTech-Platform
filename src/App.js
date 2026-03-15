import { Route, Routes } from 'react-router'
import './App.css'
import Home from './pages/Home'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Navbar from './components/common/Navbar'
import About from './pages/About'
import Contact from './pages/Contact'
import ForgotPassword from './pages/ForgotPassword'
import OpenRoute from './components/core/Auth/OpenRoute'
import UpdatePassword from './pages/UpdatePassword'
import VerifyEmail from './pages/VerifyEmail'
import PrivateRoute from './components/core/Auth/PrivateRoute'
import Dashboard from './pages/Dashboard'
import MyProfile from './components/core/Dashboard/MyProfile'
import Settings from './components/core/Dashboard/Settings'
import EnrolledCourses from './components/core/Dashboard/EnrolledCourses'
import Cart from './components/core/Dashboard/Cart'
import { useSelector } from 'react-redux'
import { ACCOUNT_TYPE } from './utils/constants'
import MyCourses from './components/core/Dashboard/MyCourses'
import AddCourse from './components/core/Dashboard/AddCourse'
import EditCourse from './components/core/Dashboard/EditCourse'
import Catalog from './pages/Catalog'
import CourseDetails from './pages/CourseDetails'
import Error from './pages/Error'
import SwiperScroll from './pages/ScrollPage'
import ViewCourse from './pages/ViewCourse'
import PurchaseHistory from './pages/PurchaseHistory'
import VideoDetails from './components/core/ViewCourse/VideoDetails'
import Instructor from './components/core/Dashboard/InstructorDashboard/Instructor'
import AdminPanel from './components/core/Dashboard/AdminDashboard/AdminPanel'
import ManageCategories from './components/core/Dashboard/AdminDashboard/ManageCategories'
import ManageUsers from './components/core/Dashboard/AdminDashboard/ManageUsers'
import PrivacyPolicy from './pages/PrivacyPolicy'
import CookiePolicy from './pages/CookiePolicy'
import Terms from './pages/Terms'

function App() {
  const { user } = useSelector((state) => state.profile)
  return (
    <>
      <div className='flex flex-col w-screen min-h-screen bg-richblack-900 font-inter'>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/scroll' element={<SwiperScroll />} />
          <Route path='catalog/:catalogName' element={<Catalog />} />
          <Route path='courses/:courseId' element={<CourseDetails />} />

          <Route
            path='/signup'
            element={
              <OpenRoute>
                <Signup />
              </OpenRoute>
            }
          />
          <Route
            path='/login'
            element={
              <OpenRoute>
                <Login />
              </OpenRoute>
            }
          />
          {/* <Route
            path='/about'
            element={
              <OpenRoute>
                <About />
              </OpenRoute>
            }
          /> */}

          <Route
            path='forgot-password'
            element={
              <OpenRoute>
                <ForgotPassword />
              </OpenRoute>
            }
          />
          <Route
            path='verify-email'
            element={
              <OpenRoute>
                <VerifyEmail />
              </OpenRoute>
            }
          />
          <Route
            path='update-password/:id'
            element={
              <OpenRoute>
                <UpdatePassword />
              </OpenRoute>
            }
          />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/privacy-policy' element={<PrivacyPolicy />} />
          <Route path='/cookie-policy' element={<CookiePolicy />} />
          <Route path='/terms-and-conditions' element={<Terms />} />
          <Route
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          >
            <Route path='dashboard/my-profile' element={<MyProfile />} />
            <Route path='dashboard/settings' element={<Settings />} />
            <Route
              path='dashboard/enrolled-courses'
              element={<EnrolledCourses />}
            />
            <Route path='dashboard/cart' element={<Cart />} />
            {user?.accountType === ACCOUNT_TYPE.STUDENT && (
              <>
                <Route
                  path='dashboard/enrolled-courses'
                  element={<EnrolledCourses />}
                />
                <Route path='dashboard/cart' element={<Cart />} />
                <Route
                  path='dashboard/purchase-history'
                  element={<PurchaseHistory />}
                />
              </>
            )}

            {user?.accountType === ACCOUNT_TYPE.ADMIN && (
              <>
                <Route path='dashboard/admin' element={<AdminPanel />} />
                <Route path='dashboard/categories' element={<ManageCategories />} />
                <Route path='dashboard/users' element={<ManageUsers />} />
              </>
            )}

            {user?.accountType === ACCOUNT_TYPE.INSTRUCTOR && (
              <>
                <Route path='dashboard/instructor' element={<Instructor />} />
                <Route path='dashboard/add-course' element={<AddCourse />} />
                <Route path='dashboard/my-courses' element={<MyCourses />} />
                <Route
                  path='dashboard/edit-course/:courseId'
                  element={<EditCourse />}
                />
              </>
            )}
          </Route>
          <Route
            element={
              <PrivateRoute>
                <ViewCourse />
              </PrivateRoute>
            }
          >
            {user?.accountType === ACCOUNT_TYPE.STUDENT && (
              <>
                <Route
                  path='view-course/:courseId/section/:sectionId/sub-section/:subSectionId'
                  element={<VideoDetails />}
                />
              </>
            )}
          </Route>

          <Route path='*' element={<Error />} />
        </Routes>
      </div>
    </>
  )
}

export default App
