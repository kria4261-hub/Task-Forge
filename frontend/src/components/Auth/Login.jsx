import { useState, useEffect } from "react";
import {useNavigate, Link } from 'react-router-dom'

function Login()
{
    const [unm, setunm]= useState('')
    const [pwd, setpwd]= useState('')
    const [err, setErr]= useState('')
    const navigate= useNavigate();


    const submitBtn=async (e)=>{
        e.preventDefault();
        try{
            const res= await fetch("http://localhost:8000/",{
                method:'POST',
                headers:{'Content-Type': 'application/json'},
                body: JSON.stringify({username: unm, password: pwd}),
            } );

            if(!res.ok) throw new Error("Failed");

            const data= await res.json();
            localStorage.setItem("access", data.access);
            localStorage.setItem("refresh", data.refresh);
            navigate('/',{replace:true});

        }
        catch{
            setErr('Invalid creds');
        }
        
    }


    return(
        <>
            <p>Login</p>
            <form onSubmit={submitBtn}>
                <label>Username</label>
                <input value={unm} onChange={(e)=>setunm(e.target.value)} />
                <label>Password</label>
                <input type="password" value={pwd} onChange={(e)=>setpwd(e.target.value)}/>
                <button>Submit</button>

                {err && <p role="alert" >{err}</p>}
            </form>
            <p>No account? <Link to="/register">Register</Link></p>
        </>
    )
}
export default Login;