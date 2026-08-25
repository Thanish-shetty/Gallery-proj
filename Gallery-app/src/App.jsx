import { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card.jsx'

const App = () => {

  const [userData, setData] = useState([]);

  const [Indx, setIndx] = useState(1)


  const getdata= async()=>{
    const response= await axios.get(`https://picsum.photos/v2/list?page=${Indx}&limit=10`)
    
    setData(response.data);
    
  }

 useEffect(() => {
   getdata()
 
 }, [Indx])
 

  let printdata=<h3 className='text-gray-400 absolute top-1/2 left-1/2 -translatex-1/2 -translatey-1/2 '>Loading....</h3>;
    if(userData.length>0){
    printdata=userData.map(function(ele,idx){
    // console.log(ele.download_url);
      return <div key={idx}>
        <Card ele={ele}/>
      </div>
    })
  }

  return (
    <div className='h-screen bg-black text-white p-4'>
       
        <div className='h-[85%] flex flex-wrap gap-4'>
          {printdata}
        </div>
        <div className='flex justify-center items-center gap-4'>
          <button  onClick={()=>{
            
          if(Indx>1){
              setIndx(Indx-1)
               setData([])
          }
          }} 
          style={{ opacity:Indx == 1 ? 0.5 : 1}}
          className='bg-amber-400 text-black text-xl font-bold p-2 rounded'>Prev</button>
          <h3>Page {Indx}</h3>
          <button  onClick={()=>{
            setData([])
            setIndx(Indx+1)
            
          }} className='bg-amber-400 text-black text-xl font-bold p-2 rounded'>Next</button>
        </div>
      </div>
  
  )
}

export default App