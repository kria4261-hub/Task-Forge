import { useState, useEffect } from "react";
import {useNavigate, Link } from 'react-router-dom'
import './Login.css';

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
            setErr('Invalid credentials');
        }
        
    }


    return(
        <div className="main">
            <div className="home">
                <p className="header">Login</p>
                <form onSubmit={submitBtn} className="logfrm">
                    <label>Username</label>
                    <input className="ip" value={unm} onChange={(e)=>setunm(e.target.value)} />
                    <label>Password</label>
                    <input className="ip" type="password" value={pwd} onChange={(e)=>setpwd(e.target.value)}/>
                    <text className="fpwd">Forgot Password ?</text>
                    <button className="subm">Submit</button>

                    {err && <p role="alert"  style={{color:'red'}}>{err}</p>}
                </form>
                <p className="foot">No account? <Link to="/register">Register</Link></p>
            </div>
        </div>
    )
}
export default Login;