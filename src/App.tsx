import { Contador } from "./components/Contador";
import { AreaCuadrado } from "./typescript/AreaCuadrado";
import { Calificaciones } from "./typescript/Calificaciones";
import { ElementoArreglo } from "./typescript/ElementoArreglo";
import { ValorArreglo } from "./typescript/ValorArreglo";



const App = () => {
  return (
    <div className="mt-2 text-center" >
      <h1>Ejercicios TypeScript - React</h1>
      <hr />
      <div className="text-start mt-2">
        <AreaCuadrado />
        <hr />
        <ElementoArreglo />
        <hr />
        <ValorArreglo/>
        <hr />
        <Calificaciones/>
        <hr />
        <Contador/>
      </div>

    </div>
  )
}

export default App;
