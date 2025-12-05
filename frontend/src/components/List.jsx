import React from 'react'

const List = () => {
  return (
    <div className='bg-gray-100'>
        <h1 className='text-xl font-semibold my-4'>Candidate List</h1>

        <div>
            <div className='border border-gray-300'>
                <div className='flex justify-between gap-4 font-semibold'>
                    <div>Name</div>
                    <div>Email</div>
                    <div>Postion</div>
                    <div>Experience(Years)</div>
                    <div>Status</div>
                    <div>Actions</div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default List