import React, { useState } from 'react'
import Navbar from './Components/Navbar'
import Card from './Components/Card'
import Banana from './assets/Banana-removebg-preview.png'
import Cat from './assets/Cat-removebg-preview.png'
import Cookie from './assets/Cookie-removebg-preview.png'
import PiPi from './assets/PiPi-removebg-preview.png'




function App() {
  
  const [items, setItems] = useState([
  { name: 'Banana', img: Banana },
  { name: 'Cat', img: Cat },
  { name: 'Cookie', img: Cookie },
  { name: 'PiPi', img: PiPi },
])
  

  return (
    <div className=' bg-black h-screen'>
      <Navbar />
      <Card items={items} />
    </div>
  )
}

export default App
