import { useEffect } from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
function Home(){
const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [task,setTask] = useState([]);
 const navigate = useNavigate();
 async function handler(e){
  e.preventDefault();
  // const NewTask =[...task, {title, description}];
  // setTask(NewTask);
  // console.log(task);
  const data = await fetch("http://localhost:3000/add",{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({title,description})
  }).then(res=>res.json() ).then(data=>{
    console.log(data);
    fetchData();
  }).catch(err=>{
    console.log(err);
  });
  setTitle("");
  setDescription("");
  }
  const fetchData = async()=>{
    const data = await fetch("http://localhost:3000/users").then(res=>res.json()).then(data=>{
      console.log(data);
      setTask(data);
    }).catch(err=>{
      console.log(err);
    });
  } 
  const deleteNote = async(id)=>{
    const data = await fetch(`http://localhost:3000/delete/${id}`,{
      method:"DELETE",
    }).then(res=>res.json()).then(data=>{
      console.log(data);
      fetchData();
    }).catch(err=>{
      console.log(err);
    });
  }
  // editNote= async(id)=>{
  //   const data =await fetch(`http://localhost:3000/edit/${id}`,{
  //     method:"PUT",
  //     headers:{
  //       "Content-Type":"application/json"
  //     },
  //     body:JSON.stringify({title,description})
  //   }).then(res=>res.json()).then(data=>{
  //     console.log(data);
  //     fetchData();
  //   }).catch(err=>{
  //     console.log(err);
  //   });
  // }
  useEffect(()=>{
    fetchData()
  },[]);

  // function deleteNote(idx){
  //    const newTask=[...task]
  //    newTask.splice(idx,1);
  //     setTask(newTask);
  // }
  return (
  <div className='bg-black h-screen w-full p-10 flex gap-40 '>
<form onSubmit={(e)=>{
  handler(e)
}}>
  <div className='flex flex-col gap-10 '>
<input  className='text-white border-2 text-xl w-lg h-15 p-4' type="text" placeholder='Title'  value={title} onChange={(e)=>{setTitle(e.target.value)}} /> 
<textarea className='text-white border-2 text-xl w-lg h-40 p-4' placeholder='Description' value={description} onChange={(e)=>{setDescription(e.target.value)}}></textarea>
<button className='bg-green-800 rounded-4xl w-lg p-3 text-xl font-bold text-white hover:bg-green-600 hover:scale-95 transition-transform duration-75 ' type='submit'>Add</button>
</div>
</form>
 
   <div className='relative flex flex-wrap  gap-8 h-[-90%] overflow-y-auto p-4 mr-0 hover:scale-105 transition-transform duration-200  '>
    {task.map((item,idx)=>{
      return(
        <div className=' relative flex flex-col hover:scale-90 transition-transform duration-200 h-60 w-70 rounded  bg-cover p-4 mb-4 'style={{backgroundImage:`url(${"https://i.etsystatic.com/25631603/r/il/2ada10/4036554679/il_570xN.4036554679_3d5y.jpg"})`}} key={idx}>
          <h1 className='text-xl font-bold text-red-700 flex justify-center pt-9'>{item.title}</h1>
          <p className='text-sm bold pt-2 pl-4 leading-4 text-black '>{item.description}</p>
            <button onClick={()=>navigate(`/edit/${item._id}`,{state:item})} className='absolute bg-blue-700 text-white text-xl pt-1 pb-1 pl-3 pr-3 rounded  bottom-4 left-5'>Edit</button>
          <button onClick={()=>deleteNote(item._id)} className='bg-red-700 mt-auto self-start text-white text-xl pt-1 pb-1 pl-2 pr-2 rounded  ml-42 '>Delete</button></div>
        
      )
    })}
   </div>
</div>)
}
export default Home;