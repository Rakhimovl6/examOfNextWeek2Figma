import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Card3 = (props: any) => {
    return (
        <div className='sm:w-[33%] mb-5 border border-gray-200 rounded-2xl p-2'>
            <Image className='w-full h-[270px] rounded-2xl' src={props.img} alt='not found' />
            <div className='p-3'>
                <p className='text-2xl font-semibold'>{props.text1}</p>
                <p className='text-[#4B5563]'>{props.text2}</p>
                <Link href={'/infoOfNovosti'} className='text-[#FFA900] pt-5 flex items-center gap-2'>{props.text3} <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="orange" className="size-5">
                    <path fillRule="evenodd" d="M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z" clipRule="evenodd" />
                </svg>
                </Link>
            </div>
        </div>
    )
}

export default Card3