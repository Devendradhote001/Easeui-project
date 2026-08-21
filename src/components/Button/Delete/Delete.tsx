import { Button } from '../Button'
import { useState } from 'react'


const Delete = () => {

    const [isdeleted, setIsDeleted] = useState(false);


   const handleDelete=()=>{
    if(isdeleted) return;
    window.alert("Item Deleted Successfully");
    setIsDeleted(true);
   } 


  return (
    <div>
        <Button 
        className='text-white'
        variant={isdeleted?"destructive" :"ok"}
        size="sm"
         disabled={isdeleted}
        onClick={()=>{
            handleDelete()
            }}>
          {isdeleted ? "Deleted" : "Delete"}
        </Button>
    </div>
  )
}

export default Delete