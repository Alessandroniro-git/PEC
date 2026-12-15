const alumnos = [ 
    {nombre: 'Pepe', faltas: 2}
    {nombre: 'Pepe', faltas: 2}
    {nombre: 'Pepe', faltas: 2}
]
let studentList = document.getElementById('student-list')
let filterButton = document.getElementById('filter')

window.addEventListener('load', () => {
    alumnos.forEach (alumno)=> { 
        let alumno = document.createElement('li')
        alumno.innerHTML = '<h3>${alumno.nombre}<h3>
        <span>Faltas: ${alumno.faltas}</span>'


    }
'
}