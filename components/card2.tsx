import React from 'react'

const Card2 = (props: any) => {
  return (
    <div className='sm:w-[33%] mb-5 sm:mb-0 bg-[#F5F5F5]  p-5 rounded-2xl flex justify-between items-center'>
        <div>
            <p className='text-2xl font-semibold'>{props.text1}</p>
            <p className='text-[#6B7280]'>{props.text2}</p>
        </div>
        <p className=''>{props.svg}</p>
    </div>
  )
}

export default Card2