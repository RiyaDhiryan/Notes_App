import {useState,useEffect} from 'react';
import { useParams,useLocation, redirect } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
function Update(){
    const params = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const prev = location.state;
    // console.log(params);
    // console.log(location.state)
    
    const [title, setTitle] = useState("");
      const [description, setDescription] = useState("");

     async function handler(e){
            e.preventDefault();
             const data = await fetch(`http://localhost:3000/edit/${params.id}`,{
                method:'PUT',
                headers:{
                    "Content-Type":"application/json"
     },
                body:JSON.stringify({title,description})
            }).then(res=>res.json()).then(data=>{
                console.log(data);
                navigate("/");
            }).catch(err=>{
                console.log(err);
            });
      }
      
       

      useEffect(()=>{
        if(prev){
        setTitle(prev.title);
        setDescription(prev.description);}
      },[prev])
    return(
        <div>
              <div className='bg-black h-screen w-full p-10 flex justify-center align-middle gap-40 pt-50 '>
<form onSubmit={(e)=>{
  handler(e)
}}>
  <div className='flex flex-col gap-10 '>
<input  className='text-white border-2 text-xl w-lg h-15 p-4' type="text" placeholder='Title'  value={title} onChange={(e)=>{setTitle(e.target.value)}} /> 
<textarea className='text-white border-2 text-xl w-lg h-40 p-4' placeholder='Description' value={description} onChange={(e)=>{setDescription(e.target.value)}}></textarea>
<button  className='bg-yellow-500 rounded-4xl w-lg p-3 text-xl font-bold text-black hover:bg-yellow-300 hover:scale-95 transition-transform duration-75 ' type='submit'>Update</button>
</div>
</form>
        </div>
        </div>
    )
}
export default Update;