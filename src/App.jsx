
import logo from './assets/logo-sushi-cat.png'
import combo from './assets/sushi cat combos.png'
import Titulo from './components/Titulo'
function App() {
  return (
    <>
      <Titulo />
      <img src={logo} alt="Logo de Sushi Cat" />

      <h2> Come rico Come sano Come Sushi Cat</h2>
      <img src={combo} alt="Sushi Combo" />
      <h3> Somos el mejor sushi de mendoza </h3>
      <button onClick={() => console.log('Botón clicado!')}>Haz clic aquí</button>
    </>
  )
}

export default App
