import { useState } from "react"

function UseState2(){
    const[count,setCount]= useState(0)
    console.log(count)

    return(
        <>
        <p>you have clicked {count} times</p>
        <button onClick={()=>{setCount(count + 1)}}>Click me</button>
        </>
    )
}

export default UseState2