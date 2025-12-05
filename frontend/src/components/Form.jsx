import React, { useState } from 'react'

const Form = () => {
    const [name,setName] = useState('')
    const [email,setEmail] = useState('')
    const [postion,setPosition] = useState('')
    const [experience,setExperience] = useState('')
    const [status,setStatus] = useState('')

    const submit = async()=>{
        const newForm = {name,email,postion,experience,status}
        console.log(newForm)

    }
    const clear = ()=>{
        setName=""
        setEmail=''
        setExperience=''
        setPosition=''
        setStatus=''
    }
  return (
    <div className='bg-gray-100 py-3'>
        <h1 className='text-xl mb-3 font-semibold'>Add/Edit Candidate</h1>
        <form className='grid grid-cols-2 gap-2'>
            <div className='flex flex-col'>
                <label htmlFor="">Name*</label>
                <input value={name} onChange={(e)=>setName(e.target.value)} type="text" required placeholder='Enter full name' className='p-2 border border-gray-300'/>
            </div>
            <div className='flex flex-col'>
                <label htmlFor="">Email*</label>
                <input  value={email} onChange={(e)=>setEmail(e.target.value)} type="text" required placeholder='name@example.com' className='p-2 border border-gray-300'/>
            </div>
            <div className='flex flex-col'>
                <label htmlFor="">Position*</label>
                <input  value={postion} onChange={(e)=>setPosition(e.target.value)} type="text" required placeholder='e.g., React Developer' className='p-2 border border-gray-300'/>
            </div>
            <div className='flex flex-col'>
                <label htmlFor="">Experience*</label>
                <input  value={experience} onChange={(e)=>setExperience(e.target.value)} type="text" placeholder='elg.,2' required className='p-2 border border-gray-300'/>
            </div>
            <div className='flex flex-col'>
                <label htmlFor="">Status*</label>
                <select name="" id=""  value={status} onChange={(e)=>setStatus(e.target.value)}  className='border border-gray-300 p-2' required>
                    <option value="Applied">Applied</option>
                    <option value="screening">Screening</option>
                    <option value="interviewed">Interviewed</option>
                    <option value="selected">Selected</option>
                    <option value="rejected">Rejected</option>
                </select>
            </div>
        </form>
        <div className='flex justify-end items-center gap-5'>
            <button className='border border-gray-300 p-4 rounded-lg' type='submit'>Save</button>
            <button className='border border-gray-300 p-4 rounded-lg' type='submit'>Clear</button>

        </div>
        <p>In React, connect these inputs to components state (comtrolled components),perform validations on submit and support both adding and ending candidates.</p>

    </div>
  )
}

export default Form