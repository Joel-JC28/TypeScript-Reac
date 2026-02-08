

export const AreaCuadrado = () => {

    const area = (lado1: number, lado2: number): number => {
        return lado1 * lado2;


    }



    return (

        <div>
            <h3>1. Area de un Cuadrado</h3>
            <span> el area del cuadraro es: {area(10, 10)}</span>
        </div>
    )
}
