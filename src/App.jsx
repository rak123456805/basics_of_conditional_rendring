import { useState } from 'react'
import './App.css'
function App() {
  const [count, setCount] = useState(0)
  const [username,setUsername]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
 function handleSubmit(event){
      event.preventDefault();
      if(username ==='' || email ==='' || password ===''){
         alert('Please fill all the details')
     }
     else if(username ==='rakshith' &&
       email ==='rak@gmail.com' && 
       password ==='rak123'){
         window.location.href = 'https://xploitsim.netlify.app/ ';//it should open in new tab
     }
     else{
         alert('Form not submitted')
     }
 }
  return (
   
    <>
    <div className='Form'>
     <form onSubmit={handleSubmit}>
      <div className='formlabel'>
      <label>
        username:
        <input type="text" name="username"  value={username} onChange={(e)=>setUsername(e.target.value)} />
      </label>
      <label>
        email:
        <input type="email" name="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
      </label>
      <label>
        password:
        <input type="password" name="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
      </label>
      </div>
      <button type='submit' >Submit</button>
     </form>
    </div>
    
    </>
  )
}

export default App
