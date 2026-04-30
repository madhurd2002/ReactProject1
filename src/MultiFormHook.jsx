import React from "react";
import{useForm} from "react-hook-form";


export default function MultiFormHook(){
    const{register, handleSubmit}=useForm(); //useForm returns object, so we use curly brackets and useState returns array, so we use square brackets.
    const onSubmit=(data)=>{
        console.log(data);
    };
return(
    <div>
        <form onSubmit={handleSubmit(onSubmit)}>
            <input type="text"

            placeholder="Enter Your Name"
            {...register("name")}/><br/>

            <input type="email"

            placeholder="Enter your Email"
            {...register("email")}/><br/>

            <input type="Password"

            placeholder="Enter your Password"
            {...register("password")}/><br/>
            <button type="submit">Submit</button>
        </form>
    </div>
)
}