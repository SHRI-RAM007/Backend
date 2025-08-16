import { useState } from 'react'
import Home from './components/Home';
import {link, Route} from 'react-router-dom';


function App() {

  return ( 
    <>   
    <nav>
      <link to="/" >Home</link>
      <link to="/user" >User</link>
      <link to="/about" >About</link>
    </nav>

    <Routes>
      <Route path='/' element={<Home />} />
    </Routes>


    </>
  )
}

export default App
