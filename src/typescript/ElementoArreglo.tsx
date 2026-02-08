

export const ElementoArreglo = () => {

    const sumarArreglo=(arreglo: number[]): number => {
        let suma: number = 0;

        for (let i: number = 0; i < arreglo.length; i++) {
            suma += arreglo[i];
        }
        return suma;
    };

    const datos: number[] = [1, 2, 3, 10];
    const totalSuma: number = sumarArreglo(datos);

    return (
        <div>
            <h3>2. Elementos del Arreglo</h3>
            <span>La suma de los arreglos es: {totalSuma}</span>
        </div>
    )
}
