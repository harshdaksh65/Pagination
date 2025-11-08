import React from 'react'

function ProductCard({image , title }) {
  return (
    <div className='w-48 h-52 border-2 rounded-2xl m-2 flex flex-col justify-between items-center'>
        <img className='w-40 h-40 object-cover' src={image} alt="image" />
        <div className='font-semibold text-center px-2 '>{title}</div>
    </div>
  )
}

export default ProductCard