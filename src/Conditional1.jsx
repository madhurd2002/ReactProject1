// Ternary operator - use for two conditions

function conditional1(){
    const isstock = true;
    return(
        <div>
            <h2>Product Detail</h2>
            {isstock ? (
                <p style={{color:'green'}}>Available</p>
            ):(
                <p style={{color:'red'}}>Out of Stock</p>
            )}  
        </div>
    )
}

export default conditional1