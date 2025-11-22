import { useState } from "react"

export default function StateDemo(){
   
    const [Count,setCount]=useState(0)
    return (<div>
        <h1>Count::{Count}</h1>
        <button onClick={()=>setCount(Count+1)}>Increment</button>
        <button onClick={()=>setCount(Count-1)}>decrement</button>
    </div>)

}