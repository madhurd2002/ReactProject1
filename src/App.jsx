// import './App.css'
import {NavLink, Outlet} from 'react-router-dom'


function App() {
const linkstyle=({isActive})=>({
  color:isActive?'red':'blue',
  display:'block',
  margin:'20px',
  textDecoration:'none',
  textAlign:'center',
  fontSize:'20px'
})


  return (
    <>
      <nav style={{border:'1px solid black',padding:'20px'}}>
        <NavLink to='/' style={linkstyle}>Home</NavLink>
        <NavLink to='/about' style={linkstyle}>About</NavLink>
        <NavLink to='/contact' style={linkstyle}>Contact</NavLink>
      </nav>
      <Outlet/>  {/*render the child component*/}
    </>
  )
}

export default App
