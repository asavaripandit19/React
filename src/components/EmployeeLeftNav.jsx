import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const EmployeeLeftNav = () => {
  return (
    <nav className=' '>
        <ul className='space-y-5  '>
            <li className='cursor-pointer text-2xl hover:bg-gray-300 p-1' ><NavLink className={({isActive})=>(isActive? 'font-bold text-red-800':'')} to='/aarav-sharma'>Aarav Sharma</NavLink></li>
            <li className='cursor-pointer text-2xl hover:bg-gray-300 p-1' ><NavLink className={({isActive})=>(isActive? 'font-bold text-red-800':'')} to='/priya-nair'>Priya Nair </NavLink></li>
            <li className='cursor-pointer text-2xl hover:bg-gray-300 p-1' ><NavLink className={({isActive})=>(isActive? 'font-bold text-red-800':'')} to='/rohan-mehta'>Rohan Mehta</NavLink></li>
            <li className='cursor-pointer text-2xl hover:bg-gray-300 p-1' ><NavLink className={({isActive})=>(isActive? 'font-bold text-red-800':'')} to='/simran-kaur'>Simran Kaur</NavLink></li>
            <li className='cursor-pointer text-2xl hover:bg-gray-300 p-1' ><NavLink className={({isActive})=>(isActive? 'font-bold text-red-800':'')} to='/aditya-verma'>Aditya Verma</NavLink></li>
            <li className='cursor-pointer text-2xl hover:bg-gray-300 p-1' ><NavLink className={({isActive})=>(isActive? 'font-bold text-red-800':'')} to='/neha-gupta'>Neha Gupta</NavLink></li>
            <li className='cursor-pointer text-2xl hover:bg-gray-300 p-1' ><NavLink className={({isActive})=>(isActive? 'font-bold text-red-800':'')} to='/arjun-reddy'>Arjun Reddy</NavLink></li>
            <li className='cursor-pointer text-2xl hover:bg-gray-300 p-1' ><NavLink className={({isActive})=>(isActive? 'font-bold text-red-800':'')} to='/ananya-singh'>Ananya Singh</NavLink></li>
            <li className='cursor-pointer text-2xl hover:bg-gray-300 p-1' ><NavLink className={({isActive})=>(isActive? 'font-bold text-red-800':'')} to='/kunal-joshi'>Kunal Joshi</NavLink></li>
            <li className='cursor-pointer text-2xl hover:bg-gray-300 p-1' ><NavLink className={({isActive})=>(isActive? 'font-bold text-red-800':'')} to='/ishita-desai'>Ishita Desai</NavLink></li>
        </ul>
    </nav>
  )
}

export default EmployeeLeftNav