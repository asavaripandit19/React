import React from 'react'
import { Mail, MapPin, Phone } from "lucide-react";

const EmployeeStructure = ({ employees }) => {
  return (
    <div className='flex justify-center items-center h-[90vh] '>
        <div className='flex justify-center items-center h-[60vh] w-[50%] shadow-xl rounded-3xl shadow-gray-600  '>
      <div className='text-center'>
        <div className='justify-center flex'>
      <img src={employees.profileImage} alt={employees.name} className='h-[180px] w-[180px]  rounded-full border-3 border-black '  />
      </div>
      <h1 className='text-center font-bold text-3xl'>{employees.name}</h1>
      <h1 className='text-[17px] text-gray-600'>{employees.role}</h1>
      <h1 className='text-[20px] mb-1'>• {employees.companyName} •</h1>
      <div>
        <div className="flex items-center gap-2">
          <Mail className="text-blue-500 w-5 h-5 text-center" />
          <span>Email: {employees.email}</span>
        </div>
        <div className='flex items-center gap-2'>
          <Phone className='text-blue-500 w-5 h-5' />
          <span>Mobile No.: {employees.mobileNo}</span>
        </div>
        <div className='flex justify-center mt-2'>
          <div className='flex items-center gap-2  '>
          <MapPin className='text-blue-500 w-5 h-5' />
          <span className='text-center'>{employees.city}</span>
        </div>
        </div>
      </div>
    </div>
    </div>
    </div>
  )
}

export default EmployeeStructure
