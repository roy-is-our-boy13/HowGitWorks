import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  return (
    <>
      <h1 className="page-title">Characters</h1>
  
  <div>
      <button onClick={() => setCount(!count)}>
        {count ? 'Hide' : 'Jesus'}
      </button>

      {count && (
        <div style={{ marginTop: '16px' }}>
          <img 
            src="https://irp.cdn-website.com/52609b29/dms3rep/multi/opt/image_Jesus+Christ_full+body-640w.jpg" 
            alt="Jesus" 
          />
        </div>
      )}
    </div>

      <div>
      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? 'Hide' : 'Martin Luther'}
      </button>

      {isVisible && (
        <div style={{ marginTop: '16px' }}>
          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrdHzM7IGLj4zFp7tArHaqPAkSbJtUvL15_orTCx2Drw&s=10" 
            alt="Martin" 
          />
        </div>
      )}
    </div>

    </>
  )
}

export default App
