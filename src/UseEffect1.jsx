import {useState, useEffect } from "react";

function UseEffect1(){

    const[count, setCount]=useState(0);
    useEffect(()=>{
        console.log('useEffect is called')
    },[]) /*It will call useEffect only when count value is changed*/ 

    return(
        <>
            <button onClick={setCount(count + 1)}>increment</button>
        </>
    )
}
export default UseEffect1;