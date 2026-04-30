import { useState } from "react";

function SingleInputForm(){
    const [name,setName]=useState('');

    const handleChange=(event)=>{
        setName(event.target.value);
    };


return(
    <>
        <input type='text'
        value={name}
        onChange={handleChange}
        placeholder="Enter your name" />

        <p>Your Name is:{name}</p>
    </>
    )
}
export default SingleInputForm;