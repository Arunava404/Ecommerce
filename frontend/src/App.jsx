import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Demo1 from './components/Demo1'
import Demo2 from './components/Demo2'
import Profile from './components/Profile'
import { Counter } from './components/Counter'
import TodoList from './components/TodoList'
import { Toggle } from './components/Toggle'
import Student from './components/Student'
import User from './components/User'
import Clear from './components/Clear'
import Password from './components/Password'
import Filter from './components/Filter'
import Home from './components/Home'
import About from './components/About'
import Effect from './components/Effect'
import Apifetch from '../components2/Apifetch'
import Add from '../components2/Add'
import Edit from '../components2/Edit'
import Loggin from '../components2/Loggin'
import Register from '../components2/Register'
import Cart from '../components2/Cart'
import CartDisplay from '../components2/CartDisplay'
import SimpleCounter from './components/SimpleCounter'
import Show from './components/Show'
import Theme from './components/Theme'
import Live from './components/Live'
import Like from './components/Like'
import Traffic from './components/Traffic'
import Input from './components/Input'
import List from './components/List'
import Bug from './components/Bug'
import FixButton from './components/FixButton'
import Tabs from './components/Tabs'
import Faq from './components/Faq'
import StudentMain from './components/StudenMain'
import Comb from './components/Comb'
import TempInput from './components/TempInput'
import Rating from './components/Rating'
import RatingMain from './components/RatingMain'
import Star from './components/Star'
import TextBox from './components/TextBox'




const todos = [
  { id: 1, text: 'Learn React', done: true },
  { id: 2, text: 'Learn Vite', done: false },
]

function App() {
  // const [count, setCount] = useState(0)
  //const [btn,setBtn]=useState(true)
  // let btn
  return (
    <div className="app-shell">
      {/* <h1>Vite + React</h1>
      <Demo1 data="some data"/>
      <Profile/> */}
      {/* <Demo2/> */}

      {/* <Product name="lenovo"price={340}inStock={false}/>
      <Product name="dell"price={400}inStock={true}/> */}

      {/* <button onClick={()=>{
      // btn=true
      //if(btn)
        // {
        //   setBtn(false)
        // }else{
        //   setBtn(true)
        // }
        btn?setBtn(false):setBtn(true)
    
      }}> button</button>
      {btn? <Counter/>:null}  */}
      {/* <Product/> */}
      {/* <TodoList todos={todos}/> */}
      {/* <Toggle/> */}
      {/* <Counter/> */}
      {/* <Student name="Arunava" marks={85}/> */}
      {/* <User isOnline={true}/> */}
      {/* <Clear/> */}
      {/* <Password/> */}
      {/* <Filter/> */}
      {/* <Effect/> */}
      {/* <Apifetch/> */}
      {/* <SimpleCounter/> */}
      {/* <Show/> */}
      {/* <Theme/> */}
      {/* <Live/> */}
      {/* <Like/> */}
      {/* <Traffic/> */}
      {/* <Input/> */}
      {/* <List/> */}
      {/* <Bug/> */}
      {/* <FixButton/> */}
      {/* <Tabs/> */}
      {/* <Faq/> */}
      {/* <StudentMain/> */}
      {/* <Comb/> */}
     {/* <TempInput/> */}
       {/* <Rating/> */}
       {/* <RatingMain/> */}
       {/* <Star/> */}
       {/* <TextBox/> */}

      {/* <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/About" element={<About />} />

        </Routes>
      // </BrowserRouter> */}
       <BrowserRouter>
       <Routes>
         <Route path="/" element={<Apifetch />} />
          <Route path="/Apifetch" element={<Apifetch />} />
         <Route path="/Add" element={<Add />} />
          <Route path="/Edit/:id" element={<Edit/>} />
          <Route path="/Loggin"element={<Loggin/>}/>
          <Route path="/Register"element={<Register/>}/>
          <Route path="/Cart/:productId"element={<Cart/>}/>
          <Route path="/CartDisplay"element={<CartDisplay/>}/>
       </Routes>
       </BrowserRouter>
    </div>
  )
}

export default App
