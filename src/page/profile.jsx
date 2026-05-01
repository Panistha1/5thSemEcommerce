import { useEffect, useState } from "react";

function Profile(){
    const[users,setUsers]=useState([]);


    //fETCH data from API
    useEffect(()=>{
        fetch("https://69deeef5d6de26e1192846d9.mockapi.io/api/v1/users")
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
                <img src="(users.image)"/ >
                <h3>(user.name)</h3>
               
                <p>Username:{users.name}</p>
                 <p>address:{users.address}</p>
                  <p>phone:{users.phone}</p>
                 </div>
            ))

        )}
       </div>

    )
}
export default  Profile