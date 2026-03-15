import * as OutlineIcons from 'react-icons/hi2'
import { useDispatch } from 'react-redux'
import { NavLink, useLocation } from 'react-router-dom'

import { resetCourseState } from '../../../slices/courseSlice'

export default function SidebarLink({ link, iconName, activeIconName }) {
  const Icon = OutlineIcons[iconName]
  const ActiveIcon = activeIconName ? OutlineIcons[activeIconName] : Icon
  const location = useLocation()
  const dispatch = useDispatch()

  const isActive = location.pathname === link.path

  return (
    <NavLink
      to={link.path}
      onClick={() => dispatch(resetCourseState())}
      className={`relative flex items-center gap-x-3 px-8 py-2.5 text-sm font-medium transition-all duration-200 ${
        isActive
          ? 'bg-yellow-800 text-yellow-50'
          : 'bg-opacity-0 text-richblack-300 hover:bg-richblack-700 hover:text-richblack-100'
      }`}
    >
      {/* Active indicator bar */}
      <span
        className={`absolute left-0 top-0 h-full w-[0.2rem] bg-yellow-50 transition-opacity duration-200 ${
          isActive ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Icon — solid when active, outline when inactive */}
      {isActive ? (
        <ActiveIcon className='text-lg flex-shrink-0' />
      ) : (
        <Icon className='text-lg flex-shrink-0' />
      )}

      <span>{link.name}</span>
    </NavLink>
  )
}
