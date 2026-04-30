export default function Array(){
    const user=[
        {id:1, name:'Madhur', age:24},
        {id:2, name:'ram', age:25}
    ];

    return(
        <>
            <ul type='none'>
                {user.map((u1)=>
                <li key={u1.id}>
                    {u1.id}.{u1.name} - {u1.age}</li>)} 
            </ul>
        </>
    )
}