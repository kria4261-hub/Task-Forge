import { useState, useEffect } from "react";
import { Route, Routes, Link, Navigate, useNavigate } from "react-router-dom";
import Dashboard from "../Side/Dashboard.jsx";
import Tasks from "../Side/Tasks.jsx";
import Projects from "../Side/Projects.jsx";
import Setting from "../Side/Setting.jsx";
import './Layout.css';

function Layout()
{
    const navigate= useNavigate();

    const token = localStorage.getItem("access");
    const [btn, setBtn] = useState([]);
    const [sub, setSub] = useState([]);

    useEffect(() => {
        if (!token) return;

        const loadData = async () => {
            const headers = { Authorization: `Bearer ${token}` };

            try {
                const taskRes = await fetch("http://localhost:8000/task/", { headers });
                if (taskRes.ok) setBtn(await taskRes.json());

                const projRes = await fetch("http://localhost:8000/task/project", { headers });
                if (projRes.ok) setSub(await projRes.json());
            } catch (err) {
                console.error(err);
            }
        };

        loadData();
    }, [token]);

    const handleOut= ()=>{
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("btn");
        localStorage.removeItem("sub");
        navigate('/login',{replace:true});
    }
    
    if (!token) return <Navigate to="/login" replace />;
      return(
          <>
                  <div className='all'>
                      <nav className='side'>
                      
                          <Link to="/" id='l'>Dashboard</Link>
                          <Link to="/t" id='l'>Tasks</Link>
                          <Link to="/p" id='l'>Projects</Link>
                          <Link to="/s" className='set' id='l'>Settings</Link>
                          <button onClick={handleOut} className="btn">Logout</button>
                      </nav>

                      <Routes>
                          <Route path='/' element={<Dashboard btn={btn}  setBtn={setBtn} sub={sub} setSub={setSub}/>} />
                          <Route path='/t' element={<Tasks ta={btn} setBtn={setBtn}/>} />
                          <Route path='/p' element={<Projects pd={sub} setSub={setSub}/>} />
                          <Route path='/s' element={<Setting />} />
                          <Route path="*" element={<Navigate to="/" replace />} />
                      </Routes>
                  </div>
          </>
      );
}
export default Layout;