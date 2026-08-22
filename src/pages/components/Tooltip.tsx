// import { Button } from "@/components/Button/Button";
// import { Button } from "@/components";
import ComponentDemo from "../ComponentsDemo";
import { Like } from "@/components/Button/Like";
import {Delete} from '@/components/Button/Delete'
import {Edit} from '@/components/Button/Edit'
import { Copy } from "@/components/Button/Copy";



const Tooltip=()=>{

const likeCode=`import { useState } from "react";
import { Button } from "../Button";

const Like = () => {
  const [liked, setLiked] = useState<boolean>(false);

  return (
    <Button
      variant={liked ? "ok" : "primary"}
      size="sm"
      onClick={() => setLiked((prev) => !prev)}
      animation="fadeIn"
      hoverAnimation="jiggle"
    >
      {liked ? "Liked ❤️" : "Like 👍🏻"}
    </Button>
  );
};

export default Like;`

const deleteCode=`import { Button } from '../Button'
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
        <Button className=text-white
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

export default Delete`


const editCode=`import React from 'react'


const Edit = () => {

    const [inpVal, setInpVal] = useState("Sanjana");
    const [isEdit, setIsEdit] = useState(false);

  return (
    <div>
       <div >
           < input 
           type="text" 
           value={inpVal}
              onChange={(e)=>setInpVal(e.target.value)}
           />
      </div> 
      <div>
        {
         isEdit?   
       (
         <button onClick={()=>setIsEdit(true)}>
          Save 
        </button>
         )
          :
           (
            <div>
               <p>{inpVal}</p>   
               <button onClick={()=>setIsEdit(true)}>
                Edit 
               </button>
            </div>
        )
        }
       
      </div>

    </div>
  )
}

export default Edit;`

const copyCode=`import React from 'react'
import {Button} from '../Button'
import { Clipboard,Check } from "lucide-react";
import { useState } from 'react';

type CopyProps={
    text:string
}

const Copy = ({text}:CopyProps) => {

 const [isCopied, setIsCopied] = useState(false);


  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);

    setIsCopied(true);

    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  };

  return (
    <div>
      <p>{text}</p>
      {
        isCopied?
        <Button 
        variant={"ok"}
        >Copied <Clipboard size={16} /></Button>
           :
        <Button
         onClick={handleCopy}
         variant={"primary"}>Copy  <Clipboard size={16} /></Button>
      }
    </div>
  )
}

export default Copy;`

  return(
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-10">

    {/* Page Heading */}
    <div>
      <h1 className="text-3xl font-bold text-gray-900">
       Tooltip
      </h1>

      <p className="mt-2 text-sm text-gray-500">
        Interactive and reusable button components for EaseUI.
      </p>
    </div>
      

      <section>
        <h2 className="mb-4 text-xl font-semibold text-gray-800">
         Like Button
        </h2>

       <ComponentDemo code={likeCode}>
        <Like />
       </ComponentDemo>
    </section>


   <section>
      <h2 className="mb-4 text-xl font-semibold text-gray-800">
        Delete Button
      </h2>

      <ComponentDemo code={deleteCode}>
        <Delete />
      </ComponentDemo>
    </section>

 <section>
      <h2 className="mb-4 text-xl font-semibold text-gray-800">
        Edit Button
      </h2>

      <ComponentDemo code={editCode}>
        <Edit />
      </ComponentDemo>
    </section>

       <section>
      <h2 className="mb-4 text-xl font-semibold text-gray-800">
        Copy Button
      </h2>

      <ComponentDemo code={copyCode}>
        <Copy text="Welcome to EaseUI — beautiful components made simple." />
      </ComponentDemo>
    </section>
    </div>
  )
  }
  export default Tooltip;
