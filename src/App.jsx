import React, { useEffect, useState } from 'react'
import axios from 'axios'
import ProductCard from './Component/ProductCard'

function App() {

  const [products, setProducts] = useState([]);

  const No_of_product = 15
  const No_of_pages = Math.ceil(products.length/No_of_product);

  const [aIdx , setaIdx] = useState(0);

  const start = No_of_product*aIdx
  const end = start + No_of_product

  const array = new Array(No_of_pages).fill(0)
  console.log(No_of_pages)

  const fetchdata = async ()=>{
    try {
      const data = await axios.get('https://dummyjson.com/products?limit=500')
      setProducts(data.data.products);
    } catch (error) {
      console.log(error);
    }
  }

  const handleprev = ()=>{
    setaIdx((prev)=>{
      if(prev >0){
        return prev-1;
      }
      else return prev
    })
    if(aIdx === 0 ){
      alert("You are on first page");
    }
  }

  const handlenext = ()=>{
    setaIdx((prev)=>{
      if(prev <array.length -1){
        return prev+1;
      }
      else return prev
    })
    if(aIdx === array.length -1){
      alert("you are on last page");
    }
  }

  useEffect(()=>{
      fetchdata();
  },[])

  return (
    <div >
      <h1 className='text-4xl font-semibold text-center'>Pagingation</h1>
      <div className='flex justify-center items-center gap-2 mt-4'>
        <button onClick={handleprev} className='border w-8 h-8'>👈</button>
        {array.map((v,idx)=>{
        return <button onClick={()=>setaIdx(idx)} className={`border w-8 h-8 ${idx === aIdx ? "bg-amber-300 border-2 rounded-md" : ""}`}>{idx+1}</button>
      })}
      <button onClick={handlenext} className='border w-8 h-8'>👉</button>
      </div>
      <div className='flex flex-wrap justify-center items-center' >
        {products.slice(start,end).map((p)=>{
        return <ProductCard key={p.id} image={p.thumbnail} title={p.title}/>
      })}
      </div>
      
    </div>
  )
}

// 0 -> 10
// 10 -> 20

export default App