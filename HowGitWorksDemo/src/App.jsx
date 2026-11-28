import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const [isVisible, setIsVisible] = useState(false);

  return (
    <>
      <h1 className="page-title">Picture Character</h1>
  
  <div>
      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? 'Hide Picture' : 'Show Picture'}
      </button>

      {isVisible && (
        <div style={{ marginTop: '16px' }}>
          <img 
            src="https://placeholder.com" 
            alt="Pop-up preview" 
          />
        </div>
      )}
    </div>


    </>
  )
}

export default App
