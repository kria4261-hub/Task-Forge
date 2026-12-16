import { useEffect, useState } from "react";

function ProjectTask({pid})
{
    const [task, setTask]= useState([])
    const [title, setTitle]= useState('')
    const [email, setEmail]= useState('')

    const url= `http://localhost:8000/task/project/${pid}/task`
    const auth= { Authorization: `Bearer ${localStorage.getItem("access")}` }

    useEffect(()=>{
        const load = async () => {
            const res = await fetch(url, { headers: auth })
            if (res.ok) setTask(await res.json())
        }
        load()
    },[pid])

    const addTask= async ()=>{
        const res= await fetch(url, {
            method: 'POST',
            headers: { ...auth, 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, email })
        })
        if (!res.ok) return alert("Could not add the task")
        const saved= await res.json()
        setTask([...task, saved])
        setTitle('')
        setEmail('')
    }

    const editTask= async (t)=>{
        const newTitle= prompt("Edit task", t.title)
        if (!newTitle) return
        const res= await fetch(`${url}/${t.id}`, {
            method: 'PATCH',
            headers: { ...auth, 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: newTitle })
        })
        if (!res.ok) return alert("Could not edit the task")
        const saved= await res.json()
        setTask(task.map((x)=> x.id === t.id ? saved : x))
    }

    const deleteTask= async (id)=>{
        const res= await fetch(`${url}/${id}`, { method: 'DELETE', headers: auth })
        if (!res.ok) return alert("Could not delete the task")
        setTask(task.filter((t)=> t.id !== id))
    }

    return(
        <>
            <ul>
                {task.map((t)=>
                <li key= {t.id}>{t.title}
                    <button onClick={()=>editTask(t)}>Edit</button>
                    <button onClick={()=>deleteTask(t.id)}>Delete</button>
                </li>)}
            </ul>
            <input placeholder="Task" value={title} onChange={(e)=>setTitle(e.target.value)} />
            <input placeholder="Member email" value={email} onChange={(e)=>setEmail(e.target.value)} />
            <button onClick={addTask}>Add task</button>
        </>
    )
}
export default ProjectTask;