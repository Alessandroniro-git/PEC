console.log ('hello')

// OGGETTO //
let alumno = {
    nombre: 'juanito',
    edad: '30',
    saludar: (persona) => {
        console.log('hola, me llamo ${alumno.nombre} y tengo ${alumno.edad} ano') 
    }
}

alumno.saludar('Pedro')

// ARRAY //
let carrito = [
    {nombre:'zapatitas',precio: 50, cantitad: 2},
    {nombre: 'fregona', precio: 20, cantitad: 5}
    {nombre: 'casco', precio: 80, cantitad: 10}
]

let. count = 0pro
console.log(carrito[count].nombre)

document.getElementById('siguiente-producto').
addEventListener('click'), () => {
    count++
    console.log(carrito[])

}

// DATE //
let fecha = new Date()
console.log('${fecha.getHours()
)

// RegExp // - Serve per cercare informazioni nella pagina (es. quando il sito mi dice di inserire un simbolo strano per creare la password, il fatto che non lo trova si chiama RegExp).

const patron = /@.*\./;
const correo = 'usuario@example.com';
