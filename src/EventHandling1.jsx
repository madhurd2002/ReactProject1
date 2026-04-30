function EventHandling1(){
    const handleClick=()=>{
        alert('button clicked')
    };

    return(
        <div>
            <button onClick={handleClick}>Click...</button>
        </div>
    )
}

export default EventHandling1