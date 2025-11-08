import axios from 'axios'
import React, { useEffect, useState } from 'react'
import ProductCard from './Component/ProductCard'

const page_size = 10;

function App() {
  const [products, setProducts] = useState([])

  const fetchdata = async () => {
    try {
      const res = await axios.get('https://dummyjson.com/products?limit=500')
      // axios returns the payload on `res.data`
      setProducts(res.data.products)
      console.log('fetched products count:', res.data.products.length)
    } catch (err) {
      console.error('Failed to fetch products:', err)
    }
  }
  
  const [currentpage, setcurrentpage] = useState(0);

  const total_Products = products.length;
  const no_of_pages = Math.ceil(total_Products/page_size);
  const startpro = currentpage*page_size;
  const endpro = startpro + page_size;
  const active_page = currentpage;

  useEffect(() => {
    fetchdata()
  }, [])

  const handleleft = ()=>{
    setcurrentpage((prev)=>prev-1)
  }

  const handleright = ()=>{
    setcurrentpage((prev)=>prev+1)
  }

  return (
    <div className='p-4'>
      <div className='text-4xl font-bold text-center mb-4'>Pagination</div>
      <div className='flex justify-center items-center'>
        <button disabled={currentpage == 0} onClick={handleleft} className='border m-2 px-3 py-1 cursor-pointer'>👈</button>
        {[...Array(no_of_pages).keys()].map((n)=>(
        <button className={`border m-2 px-3 py-1 cursor-pointer ${n === active_page ?  "bg-amber-400" : "bg-white"}`} onClick={()=>setcurrentpage(n)}>{n+1}</button>
        
      ))}
      <button disabled={currentpage === no_of_pages-1} onClick={handleright} className='border m-2 px-3 py-1 cursor-pointer'>👉</button>
      </div>
      <div className='flex flex-wrap justify-center items-center'>
        {products.slice(startpro,endpro).map((p) => (
          <ProductCard key={p.id} image={p.thumbnail} title={p.title} />
        ))}
      </div>
    </div>
  )
}

export default App