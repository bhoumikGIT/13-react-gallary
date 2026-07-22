import axios from 'axios'
import { useEffect, useState } from 'react'
import { Card } from './Component/card'
 

export const App = () => {

  const [Data, setData] = useState([])
  const [Index, setIndex] = useState(1)

 
  useEffect(() => {
    const getData = async() => {
      const response = await axios.get(`https://picsum.photos/v2/list?page=${Index}&limit=10`)
       console.log(response.data)
       setData(response.data)
     }
    getData()
   }, [Index])
  
  let printUserData = <h3 className='font-bold text-2xl text-gray-300 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 '>
    Loading...
  </h3>

  if(Data.length > 0){
    printUserData = Data.map((e, id) => {
      return (
       <div>
       <Card e={e} id={id} />
       </div>
      )
      
    })
  }

  return (
    <>

    <div className='h-screen w-full bg-black overflow-auto'>


      <div className='text-white flex flex-row flex-wrap gap-10 justify-center m-10'>
        {printUserData}
      </div>

      <div className=' flex absolute left-1/2 bottom-20 -translate-x-1/2 gap-5'>
        <button 
        onClick={() => {
          if(Index>1){setIndex(Index-1)}
          setData([])
        }}
        className='bg-amber-500 font-bold text-sm py-2 px-4 cursor-pointer active:scale-95 rounded'>
          Prev
        </button>

        <h4 className='text-white font-bold text-xl '>Page {Index}</h4>

        <button 
        onClick={() => {
          setIndex(Index+1)
          setData([])
        }}
        className='bg-amber-500 font-bold text-sm py-2 px-4 cursor-pointer active:scale-95 rounded'>
          Next
        </button>
      </div>

    </div>
    </>
  )
}