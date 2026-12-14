import { useState } from "react"
import Search from "./Search"
import AddUser from "./AddUser"

function Projects({pd, setSub})
{
    const [ed,setEd]=useState(null)
    const [temp, setTemp]= useState(null)

    const [tx, setTx]= useState('')
    const [ded, setDed]= useState('')

    const [add, setAdd]= useState(false)

    const handleDel=async (index)=>{
        try{
            const resp= await fetch(`http://localhost:8000/task/project/${index}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("access")}`,
                },
            })
            if (!resp.ok) throw new Error('Failed to delete')
            setSub((res)=>(res.filter((item)=> item.id !== index)))
        }
        catch(err){
            console.error(err)
        }
    }

    const handleEdit=(idx)=>{
        const item= pd.find((f)=>f.id === idx)
        setEd(idx)
        setTemp({
            ttl: item.title,
            tasks: (item.task ?? []).join('\n'),
            datl: item.dedline
        })
        
    }

    const handleChange=(e)=>{
        setTemp({...temp, [e.target.name]: e.target.value   })
    }
    
    const handleUpd=async ()=>{
        const title= temp.ttl
        const task= temp.tasks.split('\n')
        const dedl= temp.datl
        try{
            const resp= await fetch(`http://localhost:8000/task/project/${ed}`, {
                method: 'PATCH',
                headers: {'Content-Type':'application/json',
                    Authorization: `Bearer ${localStorage.getItem("access")}`,
                },
                body: JSON.stringify({title, task,dedline:dedl })
            })
            if (!resp.ok) throw new Error('Failed to Edit')
            setSub((prev)=>
            prev.map((p)=>
            (p.id === ed ?  {...p, title , task, dedl} : p)
                )
            )
            setEd(null)     
        }
        catch(err){
            console.error(err)
        }
    }

    const res= pd.filter(p=> p.title.toLowerCase().includes(tx.toLowerCase()))

    const handleDelTask=async (pid, index)=>{
        const item= pd.find((f)=>f.id === pid)
        const task= item.task.filter((_,j)=> j!== index )
        try{
            const resp= await fetch(`http://localhost:8000/task/project/${pid}`, {
                method:'PATCH',
                headers:{'Content-Type':'application/json',
                    Authorization: `Bearer ${localStorage.getItem("access")}`,
                },
                body:JSON.stringify({task})

            })
            if (!resp.ok) throw new Error ("Failed to delete")
            
            setSub((prev)=>prev.map((p)=>(p.id== pid ? {...p, task}: p)))
        }
        catch(err){
            console.error(err)
        }
    }

    return(
        <>
            <h1>Projects</h1>

            <Search data={setTx}/>

            {ed !== null &&(
                <div>
                    <p>Edit</p>
                    <label>Title</label>
                    <input name='ttl' value={temp.ttl} onChange={handleChange} />
                    <label>Tasks</label>
                    <textarea name="tasks" value={temp.tasks} onChange={handleChange} />
                    <label>Deadline</label>
                    <input type="date" name="datl" value={temp.datl} onChange={handleChange}  />
                    
                    <button onClick={handleUpd}>Update</button>
                </div>
            )}

            {res.map((s)=>
                <div key={s.id}>
                    <strong>{s.title} </strong>
                    <button onClick={()=>handleDel(s.id)}>Completed</button>
                    <button onClick={()=>handleEdit(s.id)}>Edit</button>
                    <AddUser index={s.id} />

                    <ul>
                    {(s.task??[]).map((t,j)=> <div key={j}><li>{t}
                        <button onClick={()=>handleDelTask(s.id,j)}>Done</button>
                    </li></div>)}
                    </ul>
                </div>
            )}

            
        </>
    );
}
export default Projects;