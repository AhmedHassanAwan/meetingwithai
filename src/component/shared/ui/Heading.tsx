import React from 'react'

function Heading({children}: {children: React.ReactNode}) {
  return (
    <h1 className='text-center text-h1'>{children}</h1>
  )
}

export default Heading