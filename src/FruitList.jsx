export default function FruitList(){
    
    const fruits = ['Apple', 'Banana', 'Cherry'];
    return(
        <>
          <ul>
            {fruits.map((fruit, index)=>
            <li key={index}>{index}{fruit}</li>  //printing list by li   
            )}
          </ul>
        </>
    )
}