import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isVisible2, setIsVisible2] = useState(false);
  const [isVisible3, setIsVisible3] = useState(false);
  const [isVisible4, setIsVisible4] = useState(false);

  return (
    <>
      <h1 className="page-title">Characters</h1>
  
  <div>
      <button onClick={() => setCount(!count)}>
        {count ? 'Hide' : 'Jesus of Nazareth'}
      </button>

      {count && (
        <div style={{ marginTop: '16px' }}>
          <img 
            src="https://i.pinimg.com/736x/93/5e/10/935e1050b39a3563562a403acc1055c6.jpg" 
            alt="Jesus" 
            className="pictureSize"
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
            className="pictureSize"
          />
        </div>
      )}
    </div>

    <div>
      <button onClick={() => setIsVisible2(!isVisible2)}>
        {isVisible2 ? 'Hide' : 'John Calvin'}
      </button>

      {isVisible2 && (
        <div style={{ marginTop: '16px' }}>
          <img 
            src="https://hips.hearstapps.com/hmg-prod/images/john-calvin-gettyimages-51246861.jpg?crop=1xw:1.0xh;center,top&resize=1200:*" 
            alt="John" 
            className="pictureSize"
          />
        </div>
      )}
    </div>

  <div>
      <button onClick={() => setIsVisible3(!isVisible3)}>
        {isVisible3 ? 'Hide' : 'St. Nicholas'}
      </button>

      {isVisible3 && (
        <div style={{ marginTop: '16px' }}>
          <img 
            src="https://as1.ftcdn.net/v2/jpg/00/65/21/88/1000_F_65218860_tkYa9WRlVtjPEIevVnPJlseKJVroX7eG.jpg" 
            alt="Nick" 
            className="pictureSize"
          />
        </div>
      )}
    </div>

    <div>
      <button onClick={() => setIsVisible4(!isVisible4)}>
        {isVisible4 ? 'Hide' : 'St Michael the Archangel'}
      </button>

      {isVisible4 && (
        <div style={{ marginTop: '16px' }}>
          <img 
            src="https://i.etsystatic.com/9741580/r/il/65db01/2250318656/il_fullxfull.2250318656_o1by.jpg" 
            alt="Mike" 
            className="pictureSize"
          />
        </div>
      )}
    </div>

    <div>
      <button onClick={() => setIsVisible4(!isVisible4)}>
        {isVisible4 ? 'Hide' : 'St Michael the Archangel'}
      </button>

      {isVisible4 && (
        <div style={{ marginTop: '16px' }}>
          <img 
            src="https://i.etsystatic.com/9741580/r/il/65db01/2250318656/il_fullxfull.2250318656_o1by.jpg" 
            alt="Mike" 
            className="pictureSize"
          />
        </div>
      )}
    </div>

    </>
  )
}

export default App

