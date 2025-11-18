
import Link from 'next/link'
import React from 'react'

const Card4 = (props:any) => {
    return (
        <div className=' mb-5 p-5 border border-gray-200 rounded-2xl'>
            <div className='flex items-center justify-between'>
                <p className='bg-black text-white p-[4px_10px] text-[14px] rounded-2xl'>{props.text1}</p>
                <div className='flex items-center gap-1'>
                    <p><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="gray" className="size-4">
                        <path fillRule="evenodd" d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" clipRule="evenodd" />
                    </svg></p>
                    <p className='text-[#9CA3AF] text-[14px]'>{props.text2}</p>
                </div>
            </div>
            <p className='text-2xl pt-4 font-semibold'>{props.text3}</p>
            <p className='pt-1 text-[#4B5563]'>{props.text4}</p>
            <Link href={'/infoOfVakanciya'} className='text-[#FFA900] pt-5 flex items-center gap-2'>{props.text5} <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="orange" className="size-5">
                <path fillRule="evenodd" d="M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z" clipRule="evenodd" />
            </svg>
            </Link>
        </div>
    )
}

export default Card4