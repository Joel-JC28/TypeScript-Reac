interface Alumno {
    nombre: string;
    edad: number;
    calificaciones: number;
}

const alumnos: Alumno[] = [

    {
        nombre: "Viviana",
        edad: 19,
        calificaciones: 10,
    },
    {
        nombre: "Wendy",
        edad: 20,
        calificaciones: 8,
    },
    {
        nombre: "Gerson",
        edad: 18,
        calificaciones: 9,
    }

];

export const Calificaciones = () => {

    const Promedio = (lista: Alumno[]): number => {

        let suma: number = 0;

        for (let i: number = 0; i < lista.length; i++) {
            suma += lista[i].calificaciones;
        }
        return suma / lista.length;
    };

    const TotalPromedio: number = Promedio(alumnos);




    return (
        <div>
            <h3>4. Promedio de las Calificaciones</h3>
            <span>El promedio de las califiacaciones es de: {TotalPromedio}</span>
        </div>
    )
}
