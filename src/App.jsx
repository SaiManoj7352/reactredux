import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserInfo from './userinfo'
import Button from './button'
function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <p> welcome to react redux</p>
      <h1>hello, redux!</h1>
      <UserInfo />
      <Button />
    </div>
  )
}

export default App
