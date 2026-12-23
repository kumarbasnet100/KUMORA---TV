import { useState } from 'react'
import './Login.css'
import logo from '../../assets/logo.svg'
import { login, signup } from '../../firebase'

const Login = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [signState, setSignState] = useState("Sign In"); //Sign in state

  const [loading, setLoading] = useState(false); //Loading state

  const user_auth = async (e)=>{
    e.preventDefault();
    setLoading(true);
    if(signState=== "Sign In"){
      await login(email, password);
    }else{
      await signup(name, email, password);
    }
    setLoading(false);
  }

  return (
    loading ? <div className="login-spinner"><div className="spinner"></div></div> :
    <div className='login'>
      <img src={logo} className='login-logo' alt="KUMORA logo" />
      <div className="login-form">
        <h1>{signState}</h1>
        <form>
          { signState === "Sign Up" ? <input type="text" placeholder='Your name' value={name} onChange={(e)=>setName(e.target.value)}/> : <></>}
          <input type="email" placeholder='Email' value={email} onChange={(e)=>setEmail(e.target.value)}/>
          <input type="password" placeholder='Password' value={password} onChange={(e)=>setPassword(e.target.value)}/>
          <button onClick={user_auth} type='submit'>{signState}</button>
          <div className="form-help">
            <div className="remember">
              <input type="checkbox" />
              <label htmlFor="">Remember Me</label>
            </div>
            <p>Need Help?</p>
          </div>
        </form>
        <div className="form-switch">
          {signState === "Sign In" ? <p>New to KUMORA? <span onClick={()=>setSignState("Sign Up")}>Sign Up Now</span></p> : <p>Already have account? <span onClick={()=>setSignState("Sign In")}>Sign In Now</span></p>}
        </div>
        <p className="disclaimer">Student project. Not affiliated with Netflix. Please don't use a password you use elsewhere.</p>
      </div>
    </div>
  )
}

export default Login
