import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// // import './index.css'
import App from './App.jsx'
// import Demo from './Demo.jsx'
// import FruitList from './FruitList.jsx'
// import Variables from './Variables.jsx'
// import Array from './Array.jsx'
// import StudentClass from './StudentClass.jsx'
// import "bootstrap/dist/css/bootstrap.min.css"
// import EventHandling1 from './EventHandling1.jsx'
// import StudentProps from './StudentProps.jsx'
// import Conditional1 from './Conditional1.jsx'
// import Conditionall2 from './conditionall2.jsx'
// import UseState1 from './UseState1.jsx'
import UseEffect1 from './UseEffect1.jsx';
// import UseState2 from './UseState2.jsx'
import{createBrowserRouter, RouterProvider} from 'react-router-dom'
// import Home from './Pages/Home.jsx'
// import About from './Pages/About.jsx'
// import Contact from './Pages/Contact.jsx'
import SingleInputForm from './SingleInputForm.jsx'
import MultipleInputForm from './MultiInputForm.jsx'
import MultiFormHook from './MultiFormHook.jsx'



// const router=createBrowserRouter([
//   {
//     path:'/',
//     element:<App/>,
//     children:[
//       {
//         path:'/',
//         element:<Home/>
//       },
//       {
//         path:'/about',
//         element:<About/>
//       },
//       {
//         path:'/contact',
//         element:<Contact/>
//       }
//     ]
//   }
// ])

createRoot(document.getElementById('root')).render(

  // <RouterProvider router={router}/>


  <StrictMode>
    {/* <App /> */}
    {/* <Demo /> */}
    {/* <button className='btn btn-primary'>Button Bootstrap</button>
    <FruitList />
    <Variables />
    <Array />
    <StudentClass name='Madhur'/>
    <EventHandling1 />
    <StudentProps name='Madhur' age={24}/>
    <Conditional1 />
    <Conditionall2 />
    <UseState1 /> */}
    <UseEffect1 /> 
    {/* <UseState2 /> */}

    {/* <SingleInputForm /> */}
    {/* <MultipleInputForm /> */}
    {/* <MultiFormHook /> */}
   </StrictMode>
)