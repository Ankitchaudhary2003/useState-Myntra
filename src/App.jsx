import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Card from './Card'
import './App.css'
import dresses from './utils/utils'
 




function App() {
  let[A,setA]=useState(dresses)
  function Sort(){
  const SortedArray=[...A].sort((a,b)=>a.price-b.price);
  setA(SortedArray)
 
}
   return (
    <>
    
<button onClick={Sort}>Sort by Price</button>
    <div className='CON'>
       <div className='content'>

        {A.map((item)=>(
          <Card
          key={item.id}
          dressName={item.dressName}
              price={item.price}
              discount={item.discount}
              buyNow={item.buyNow}
            

          
          
          
          />
        ))}

  



         

          

    
    
      
     

    </div>
    
    </div>
   
   
     
    </>
  )
}

  





 

export default App
