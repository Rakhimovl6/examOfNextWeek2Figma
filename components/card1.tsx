import Image from 'next/image'
import React from 'react'

const Card1 = (props: any) => {
  return (
    <div className='sm:w-[50%] mb-5 sm:mb-0 h-[210px] bg-[#F5F5F5] items-center rounded-2xl p-5 flex justify-center'>
        <div className='text-center '>
            <p className='flex justify-center'>{props.svg}</p>
            <p className='font-semibold pt-3 text-2xl'>{props.text1}</p>
            <p className='text-[#6B7280]'>{props.text2}</p>
        </div>
    </div>
  )
}

export default Card1