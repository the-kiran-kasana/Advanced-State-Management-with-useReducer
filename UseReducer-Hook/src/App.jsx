import { useState } from 'react'
import './App.css'
import HookUseReduce from "./components/HookUseReduce";
import CollegesCom from "./components/CollegesCom";
import Counter from "./components/Counter";
import ToggleVisibility from "./components/ToggleVisibility";
import FormData from "./components/FormData";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <FormData />
{/*      <CollegesCom /> */}
{/*      <Counter /> */}
{/*          <ToggleVisibility /> */}{/*   <HookUseReduce /> */}
    </>
  )
}

export default App
