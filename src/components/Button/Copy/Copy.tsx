import React from 'react'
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
    <div className='flex gap-3 items-center'>
      <p>{text}</p>
      {
        isCopied?
        <Button 
        variant={"ok"}
        >Copied <Check size={16} /></Button>
           :
        <Button
         onClick={handleCopy}
         variant={"primary"}>Copy  <Clipboard size={16} /></Button>
      }
    </div>
  )
}

export default Copy;