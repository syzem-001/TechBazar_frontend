import React from 'react'
import * as FaIcon from 'react-icons/fa6'


export const CategCards = ({data}) => {

    const icon = data.icon

    const ReactIcon = FaIcon[icon]

  return (
    <div className='flex min-h-100 w-90 flex-col items-center rounded-2xl bg-sky-100 p-4 hover:bg-slate-300 '>
      <div className='flex h-20 w-full shrink-0 items-center justify-center gap-4 px-2 text-center '>
        <ReactIcon className='shrink-0' size={32} color='blue' />
        <h2 className='line-clamp-2 text-center text-3xl font-extrabold leading-tight text-sky-950'>
          {data.name}
        </h2>
      </div>
      <pre aria-hidden='true' className='flex w-full flex-1 items-center justify-center py-2 text-md leading-5'>
        <code className='w-full whitespace-pre-wrap break-words text-center font-mono'>
          <span className='text-slate-400'>{'{'}</span>{'\n'}
          {'  '}<span className='text-cyan-700'>name</span><span className='text-slate-400'>: </span><span className='text-emerald-700'>{JSON.stringify(data.name ?? '')}</span><span className='text-slate-400'>,</span>{'\n'}
          {'  '}<span className='text-cyan-700'>description</span><span className='text-slate-400'>: </span><span className='text-indigo-700'>{JSON.stringify(data.description || data.desc || '')}</span><span className='text-slate-400'>,</span>{'\n'}
          {'  '}<span className='text-cyan-700'>icon</span><span className='text-slate-400'>: </span><span className='text-amber-700'>{JSON.stringify(data.icon ?? '')}</span>{'\n'}
          <span className='text-slate-400'>{'}'}</span>
        </code>
      </pre>
      <p className='mt-auto w-full shrink-0 pt-3 text-center font-extrabold text-slate-900'>
        {data.description || data.desc}
      </p>
    </div>
  )
}
