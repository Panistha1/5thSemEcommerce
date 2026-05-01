export const Test=()=>{
    const testjsonData ={
      
  "userId": 1,
  "id": 1,
  "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
  "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"

    }
   const arrayJsonData=[
        {id:1,name:"ram",lastName:"thapa"},
        {id:2,name:"rita",lastName:"thapa"},
        {id:3,name:"sita",lastName:"thapa"},
        {id:4,name:"sam",lastName:"thapa"},
    ]
    return(
        <>
        <h1> My User Title is </h1>
        <p>
           { testjsonData.title}
        </p>
        <p>{arrayJsonData.map((item) => (
            <div>
            user name is:{item?.name}</div>
    ))}</p>
    <h1>my User title is </h1>
    <p>{testjsonData.title}</p>

     <h2>All users(with index)</h2>
     {arrayJsonData.map((item, index) => (
        <div key={item.id}> 
        <p>{index+1}.{item.name}</p></div>
     ))}

    <h2>first 2 users(slice)</h2>
    {arrayJsonData.slice(0,2).map((item)=>(
        <div key={item.id}> 
        <p>{item.name}</p></div>

    ))}

    <h2>filtered users(id &gt;2)</h2>
    {arrayJsonData.filter(item => item.id > 2)
    .map(item => (<div key={item.id}> 
    <p>{item.name}</p></div>)
    )}
        </>
    )
}