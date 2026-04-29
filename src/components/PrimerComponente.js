import React from 'react'

export const PrimerComponente = () => {

    let nombre = "Leonardo"
    let edad = 19;

    let cursos=[
        "React",
        "Angular",
        "Vue"
    ]

    return (
    <div>
        
        <h1>Mi Primer Componente</h1>
        <p>Este es un texto en mi componente</p>
        <p>Nombre : {nombre}</p>
        <p>Edad : {edad}</p>
        <h2>Cursos :</h2>
        <ul>
            {cursos.map((curso, index) => (
                <li key={index}>{curso}</li>
            ))}
        </ul>

    </div>
  )
}
