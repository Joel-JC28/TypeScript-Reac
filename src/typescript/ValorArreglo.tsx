

export const ValorArreglo = () => {

    const arreglo: number[]=[5 ,10 ,15 ,20 ,25 ,30 ,35 ,40 ,45 ,50];

    const nuevoArreglo: number[] = arreglo.map((valor: number): number => {

        return valor / 5;


    });


    return (
        <div>
            <h3>3. Valor de un nuevo Arreglo</h3>
            <span>El valor del arreglo es: {nuevoArreglo}</span>
        </div>
    )
}
