import { useState } from "react";
import {useNavigate, Link} from 'react-router-dom';
function Register()
{
    const [uname, setUname]= useState('');
    const [email, setEmail]= useState('');
    const [pwd, setPwd]= useState('');
    const [cpwd, setCpwd]= useState('');
    const [err, setErr]= useState('');

    const navigate= useNavigate();

    const handleSubmit=async (e)=>{

        e.preventDefault();

        if (pwd !== cpwd){
                setErr('Password donot match');
                return;
            }

        try{
            const res= await fetch('http://localhost:8000/register/', {
                method: 'POST',
                headers: {'Content-Type':'application/json'},
                body: JSON.stringify({username:uname, email:email, password:pwd, password2:cpwd})
            });

            if (!res.ok) throw new Error("Failed to Save");

            setErr('');
            navigate('/Login');
        }
        catch(err){
            console.log(err);
            setErr('Couldnot reach server');
        }

    }

    return (
        <div className="main">
            <div className="home">
            <p className="header">Register</p>

            <form onSubmit={handleSubmit} className="logfrm">
                <label>Email</label>
                <input className="ip" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
                <label>Username</label>
                <input className="ip" type="text" value={uname} onChange={(e)=>setUname(e.target.value)} required />
                <label>Create Password</label>
                <input className="ip" type="password" value={pwd} onChange={(e)=>setPwd(e.target.value)} required />
                <label>Confirm Password</label>
                <input className="ip" type="password" value={cpwd} onChange={(e)=>setCpwd(e.target.value)} required />

                {err && <p role="alert">{err}</p> }
                <button className="subm">Submit</button>
            </form>
            <p className="foot">Already have an account? <Link to="/login">Login</Link></p>
            </div>
        </div>
    );
}

export default Register;