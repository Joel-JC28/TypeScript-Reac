
import { useState } from 'react';


export const Contador = () => {

    const [ValorContador, setValorContador] = useState<number>(0);

    const cambiarContador = (numero: number) => {

        setValorContador(ValorContador + numero);
    }
    const restarCambio = (numero: number) => {

        setValorContador(ValorContador - numero)
    }



    return (

        <div>
            <h3>
                5. Contenedor
            </h3>
            <div className='contaiener d-flex justify-content-center mt-2' style={{ width: 150, backgroundColor: "#789cd4" }}>
                <div className='bg-ligth p-4 text-center rounded shadow'>
                    <div className="border border-success mb-3 py-1 fw-bold">{ValorContador}</div>
                    <button className='btn btn-primary ' onClick={() => cambiarContador(1)}>+1 </button>
                    &nbsp;
                    <button className='btn btn-primary ' onClick={() => restarCambio(1)}>-1</button>
                </div>
            </div>
        </div>
    )
}
