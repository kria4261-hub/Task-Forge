import { useState } from "react";

function AddUser({index})
{

    const [add, setAdd]= useState(false)
    const [mail, setMail]= useState('')
    const [role, setRole]= useState('viewonly')
    const [msg, setMsg]= useState('')

    const handleAdd=()=>{
        setAdd(true)
    }

    const handleSub=async ()=>{
        try{
            const res= await fetch(`http://localhost:8000/task/project/${index}/share`,{
                method: 'POST',
                headers: {
                    'Content-Type':'application/json',
                    Authorization : `Bearer ${localStorage.getItem("access")}`
                },
                body: JSON.stringify({email: mail})
            })
            if(!res.ok) throw new Error("Failed Operation")
            setMsg('Success')
            setMail('')
        }
        catch(err)
        {
            console.log(err);
        }
    }
    return(
        <>
            <button onClick={handleAdd}>Add User</button>
            {add &&  (
                <>
                    <label>Email</label>
                    <input type="email" value={mail} onChange={(e)=>setMail(e.target.value)} />
                    <label>Role</label>
                    <button onClick={handleSub}>Confirm</button>
                    <p>{msg}</p>
                </>
            )}
        </>
    );
}

export default AddUser;