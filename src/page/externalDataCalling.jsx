import { useEffect, useState } from "react";

function ExternalApiDataFetch(){
    const[users,setUsers]=useState([]);


    //fETCH data from API
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((res)=>res.json())
        .then((data)=>setUsers(data))
        .catch((err)=>console.error(err));

    },[]);

    return(
       < div style={{padding:"20px"}}>
        <h1> user from api</h1>
        {users.length===0?(
            <p>loading.....</p>
        ):(
            users.map((users)=>(
            <div
            key={users.id}
            style={{
                border : "1px solid gray",
                margin :"10px",
                padding :"10px"
            }}>
                <h3>(user.name)</h3>
                <p>Email:{users.email}</p>
                <p>Username:{users.username}</p>
                 </div>
            ))

        )}
       </div>

    )
}
export default ExternalApiDataFetch