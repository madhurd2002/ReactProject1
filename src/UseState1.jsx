import { useState,useEffect } from "react"

export default function UseState1()
{

    // let count=0;
    // function increment(){
    //     count++;
    //     console.log(count);
    // }    

    const[count,setCount] = useState(0) // count - variable, setCount-function, useState-predefined function
    const[counter,setCounter] = useState(0)
    // console.log(count);
    useEffect(()=>{
        console.log('useEffect is called')
    },[count]) /*It will call useEffect only when count value is changed*/ 
    
    return(
        <>
        {/* <h2>count:{count}</h2>
            <button onClick={increment}>Click Me</button> */}

        <h2>count:{count}</h2>
        <button onClick={()=>setCount(count + 1)}>increment</button>
        <h2>counter:{counter}</h2>
         <button onClick={()=>setCounter(counter + 1)}>increment</button>
        </>
    )
}