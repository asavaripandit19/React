import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// import EmployeeData from './components/EmployeeData'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import EmployeeLeftNav from './components/EmployeeLeftNav'
import EmployeeStructure from './components/EmployeeStructure'
import PageNotFound from './components/PageNotFound'


function App() {
  const response = [
    {
      "name": "Aarav Sharma",
      "email": "aarav.sharma@example.com",
      "role": "Software Engineer",
      "companyName": "Infosys",
      "city": "Bengaluru",
      "mobileNo": "+91-9876543210",
      "profileImage": "https://randomuser.me/api/portraits/men/10.jpg",
      "path": "/aarav-sharma"
    },
    {
      "name": "Priya Nair",
      "email": "priya.nair@example.com",
      "role": "HR Manager",
      "companyName": "TCS",
      "city": "Mumbai",
      "mobileNo": "+91-9876543211",
      "profileImage": "https://randomuser.me/api/portraits/women/20.jpg",
      "path": "/priya-nair"
    },
    {
      "name": "Rohan Mehta",
      "email": "rohan.mehta@example.com",
      "role": "Data Analyst",
      "companyName": "Wipro",
      "city": "Hyderabad",
      "mobileNo": "+91-9876543212",
      "profileImage": "https://randomuser.me/api/portraits/men/30.jpg",
      "path": "/rohan-mehta"
    },
    {
      "name": "Simran Kaur",
      "email": "simran.kaur@example.com",
      "role": "UI/UX Designer",
      "companyName": "Zoho",
      "city": "Chennai",
      "mobileNo": "+91-9876543213",
      "profileImage": "https://randomuser.me/api/portraits/women/40.jpg",
      "path": "/simran-kaur"
    },
    {
      "name": "Aditya Verma",
      "email": "aditya.verma@example.com",
      "role": "Project Manager",
      "companyName": "HCL",
      "city": "Noida",
      "mobileNo": "+91-9876543214",
      "profileImage": "https://randomuser.me/api/portraits/men/50.jpg",
      "path": "/aditya-verma"
    },
    {
      "name": "Neha Gupta",
      "email": "neha.gupta@example.com",
      "role": "Business Analyst",
      "companyName": "Accenture",
      "city": "Pune",
      "mobileNo": "+91-9876543215",
      "profileImage": "https://randomuser.me/api/portraits/women/60.jpg",
      "path": "/neha-gupta"
    },
    {
      "name": "Arjun Reddy",
      "email": "arjun.reddy@example.com",
      "role": "DevOps Engineer",
      "companyName": "Tech Mahindra",
      "city": "Hyderabad",
      "mobileNo": "+91-9876543216",
      "profileImage": "https://randomuser.me/api/portraits/men/70.jpg",
      "path": "/arjun-reddy"
    },
    {
      "name": "Ananya Singh",
      "email": "ananya.singh@example.com",
      "role": "Marketing Specialist",
      "companyName": "Cognizant",
      "city": "Kolkata",
      "mobileNo": "+91-9876543217",
      "profileImage": "https://randomuser.me/api/portraits/women/80.jpg",
      "path": "/ananya-singh"
    },
    {
      "name": "Kunal Joshi",
      "email": "kunal.joshi@example.com",
      "role": "QA Engineer",
      "companyName": "Capgemini",
      "city": "Ahmedabad",
      "mobileNo": "+91-9876543218",
      "profileImage": "https://randomuser.me/api/portraits/men/90.jpg",
      "path": "/kunal-joshi"
    },
    {
      "name": "Ishita Desai",
      "email": "ishita.desai@example.com",
      "role": "Content Writer",
      "companyName": "Mindtree",
      "city": "Pune",
      "mobileNo": "+91-9876543219",
      "profileImage": "https://randomuser.me/api/portraits/women/95.jpg",
      "path": "/ishita-desai"
    }
  ]


  return (
    <>
      <BrowserRouter>
  <div className="flex h-[100vh]"> 
   
    <div className="w-1/4 bg-gray-200 p-6 flex rounded-e-4xl flex-col text-center">
      <h1 className="font-bold text-3xl my-[20px]">Team Members</h1>
      <EmployeeLeftNav className="flex-1 " />
    </div>

    
    <div className="flex-1 p-6 h-full overflow-auto">
      <Routes>
        <Route path="/" element={<Navigate to="/aarav-sharma" />} />
        {response.map((employees, index) => (
          <Route
            key={index}
            path={employees.path}
            element={<EmployeeStructure employees={employees} />}
          />
          
        ))}
        <Route path='*' element={<PageNotFound/>}/>
      </Routes>
    </div>
  </div>
</BrowserRouter>

    </>
  )
}

export default App
