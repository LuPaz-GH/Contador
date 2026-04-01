import './App.css';
import Boton from './componentes/Boton';
import Contador from './componentes/Contador';
import freeCodeCampLogo from './imagenes/freecodecamp-logo.png';
import { useState } from 'react';

function App() {
  const [numClics, setNumClics] = useState(0);

  const manejarClic = () => {
    setNumClics(prev => prev + 1); //La solución prev => prev + 1 le dice a React: "Usa siempre el valor más actual del estado en el momento de hacer clic"
    console.log("¡Clic detectado! Nuevo valor:", numClics + 1);  // ← para debug
  };

  const reiniciarContador = () => {
    setNumClics(0);
    console.log("¡Reiniciado a 0!");
  };

  return (
    <div className='App'>
      <div className='freecodecamp-logo-contenedor'>
        <img 
          className='freecodecamp-logo'
          src={freeCodeCampLogo}
          alt='freeCodeCamp' 
        />
      </div>

      <div className='contenedor-principal'>
        <Contador numClics={numClics} />
        
        <Boton 
          texto="Clic"
          esBotonDeClick={true}
          manejarClick={manejarClic} 
        />
        
        <Boton 
          texto="Reiniciar"
          esBotonDeClick={false}
          manejarClick={reiniciarContador} 
        />
      </div>
    </div>
  );
}

export default App;