
import { useState } from 'react';
import './App.css'

import SeuNome from './components/SeuNome'
import Saudacao from './components/Saudacao.jsx';

function App() {

  const [nome, setNome] = useState("");

  return (
    <div className='App' >
      <SeuNome setNome={setNome}/>
      <Saudacao nome={nome}/>
    </div>
  )
}

export default App
