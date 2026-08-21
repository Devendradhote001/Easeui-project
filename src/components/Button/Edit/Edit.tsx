
import { useState } from 'react';
import { Button } from '../Button'

const Edit = () => {

    const [inpVal, setInpVal] = useState("Sanjana");
    const [isEdit, setIsEdit] = useState(false);

  return (
    <div>
      <div>
        {
         isEdit? 
         <div className='gap-3 flex' >
           < input 
           className='border border-black rounded '
           type="text" 
           value={inpVal}
              onChange={(e)=>setInpVal(e.target.value)}
           />
            
              <Button 
              variant={"ok"}
              size="sm"
              
              onClick={()=>setIsEdit(false)}>
               Save 
             </Button>
         
        
       </div>   
       :
         (

          <div className="flex gap-3">
               <p className='bg-gray-700 rounded text-white text-bold p-1' >{inpVal}</p>   
               <Button 
               variant={"primary"}
               size="sm"
               onClick={()=>setIsEdit(true)}>
                Edit 
               </Button>
            </div>
         )
        }
       
      </div>

    </div>
  )
}

export default Edit;