import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import EmojiSearch from './Search'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <EmojiSearch />
    </>
  )
}

export default App
