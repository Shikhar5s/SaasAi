import React,{useState} from 'react'

import Markdown from 'react-markdown'

const Creationitem = ({item}) => {
    const [expanded,setExpanded]=useState(false);


  return (
    <div onClick={()=>setExpanded(!expanded)} className='p-4 max-w-5xl text-sm bg-white border border-gray-200 rounded-lg cursor-pointer'>
        <div className='flex justify-between items-center gap-4'>

            <div>
                <h1>{item.prompt}</h1>
                <p>{item.type}-{new Date(item.created_at).toLocaleString()}</p>
            </div>
            <button className='bg-[#EFF6FF] border border-[#BFDBFE] text-[#1E40AF] '>{item.type}</button>
        </div>
        {
            expanded && (
               <div>
                
                    {item.type=='image'?(
                        <div>
                            <img src={item.content} alt="image" className='mt-3 w-fullmax-w-md' />
                        </div>
                    ):(
                        <div className='mt-3 h-full overflow-y-scroll text-sm text-slate-700'>
                             <div>
                                <Markdown>{item.content}</Markdown>
                             </div>
                        </div>
                    )}
                
               </div> 
            )
        }
      
    </div>
  )
}

export default Creationitem
