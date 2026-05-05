const test = (nota, bonus, resultado) => {
    try {
        const analisis = promocion(nota, bonus)
        if (analisis == resultado) {
            console.log(`Paso la prueba con exito. Resultado obtenido: ${analisis}`)
        }
        else {
            console.log(`No paso la prueba. Resultado obtenido: ${analisis}. Resultado esperado:${resultado}`)
        }
    }
    catch (e) {
        console.error(e.message)
    }

}
const promocion = (notas, bonus) => {
    try {

        let suma = 0
        for (let i = 0; i < notas.length; i++) {

            suma = suma + notas[i] //el editor de codigo me separa el + y el = por lo que tuve que hacerlo asi.
        }
        //console.log(suma)
        let promedio = suma / notas.length
        //console.log(promedio)
        if (promedio >= 4 && promedio < 10 && bonus === true) {
            promedio++
        }
        if (promedio >= 7 && promedio <= 10) {
            console.log(promedio)
            return "PROMOCIONA"
        } else if (promedio >= 4 && promedio < 7) {
            console.log(promedio)
            return "EXAMEN"
        } else {
            console.log(promedio)
            return "RECURSA"
        }
    }
    catch (e) {
        console.error(e.message)
    }

}

test([7, 7, 7], false, "PROMOCIONA")
console.log("------------------------")
test([6, 6, 6], true, "PROMOCIONA")
console.log("------------------------")
test([3, 3, 3], true, "RECURSA")
console.log("------------------------")
test([10, 10], true, "PROMOCIONA")