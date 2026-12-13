import { useState } from "react";
import Search from "./Search";

function Tasks({ta, setBtn})
{
    const [ed, setEd]= useState(null)
    const [txt, setTxt]= useState('')
    const [ser, setSer]= useState('')

    const [des, setDes]= useState('')
    const [ddl, setDdl]= useState('')

    const handleEdit= (index)=>{
        setEd(index.id)
        setTxt(index.title)
        setDes(index.desc)
        setDdl(index.dedline)
    }

    const handleUpd=async()=>{
        const itm=ta.find((t)=> t.id === ed)
        try {
            const res = await fetch(`http://localhost:8000/task/tasks/${itm.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("access")}`,
             },
            body: JSON.stringify({ title: txt, desc: des, stats: itm.stat === 'compl', dedline: ddl  }),
            });
            if (!res.ok) throw new Error("Failed to save");
    

            setBtn((prev)=>
                prev.map((p)=>
                    (p.id=== ed ? {...p, title:txt, desc: des, dedline: ddl}: p)
                )
            )
            setEd(null)
            setTxt('')
            
        }
         catch (err) {
            console.error(err);
        }    

    }

    const handleDel=async (id)=>{
        try{
            const resp= await fetch(`http://localhost:8000/task/tasks/${id}`,{
                method:'DELETE',
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("access")}`,
                },
            })
            if (!resp.ok) throw new Error("Failed to delete");

            setBtn((res) =>res.filter((item)=>item.id !== id))
            
        }
        catch(err){
            console.error(err)
        }
    }

    const res= ta.filter(i=>(i.title ?? "").toLowerCase().includes(ser.toLowerCase()))

    return(
        <>
            <h1>Tasks</h1>

            <Search data={setSer}/>
            

            {ed !== null && (
                <div>
                    <p>Edit Task</p>
                    <label>Title</label>
                    <input value={txt} onChange={(e)=>setTxt(e.target.value)}/>
                    <label>Description</label>
                    <input value={des} onChange={(e)=>setDes(e.target.value)} />
                    <label>Deadline</label>
                    <input type='date' value={ddl} onChange={(e)=>setDdl(e.target.value)}/>
                    
                    <button onClick={handleUpd}>Update</button>
                </div>
            )}

            {res.map((data)=>
                <p key={data.id}>{data.title} <button onClick={()=>handleEdit(data)}>Edit</button>
                <button onClick={()=>handleDel(data.id)}>Done</button></p>
                
            )}
        </>
    );
}
export default Tasks;