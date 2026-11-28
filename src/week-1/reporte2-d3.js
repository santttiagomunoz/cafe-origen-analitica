import { productoEstrellaPorCiudad } from "./catalogo-d3.js"
import { clientesRecurrentes } from "./recurrentes-d2.js"
import { comboRegaloFuerzaBruta } from "./catalogo-d3.js"
import { primerClienteUnico } from "./catalogo-d3.js"
import { mejorSemanaBruta } from "./reporte-d3.js"
import { catalogo } from "./catalogo-d3.js"
import { generarDiasAleatorios } from "./reporte-d3.js"
import { ventas } from "./datos-d1.js"
import { generarVentas } from "./generador-d2.js"

const ventasDia1 = ventas

export function generarReporte({
  ventas = [],
  catalogo = [],
  valorObjetivo = 0,
  cantidadDias = 30,
  k = 7,
}) { // aqui empieza un un block statement (las variables declaradas ahi solo existen ahi)
  const diasAleatorios = generarDiasAleatorios(cantidadDias);

  return {
    clientesRecurrentes: clientesRecurrentes(ventas),
    productoEstrellaPorCiudad: productoEstrellaPorCiudad(ventas),
    comboRegalo: comboRegaloFuerzaBruta(catalogo, valorObjetivo),
    primerClienteUnico: primerClienteUnico(ventas),
    mejorSemana: mejorSemanaBruta(diasAleatorios, k),
    metaDias: {
      cantidadDias,
      k,
      diasGenerados: diasAleatorios,
    },
  };
}


//console.log("reportee: ",generarReporte({ventas: ventas, catalogo:catalogo, valorObjetivo:87000, cantidadDias:30, k: 7}))

export function resolverVentasDesdeArgs(argv = process.argv){

  const arg = argv[2]

  if(arg === undefined || arg.toLowerCase() === "dia1"){
    return{
      origen: "dia1",
      ventasGeneradas: ventasDia1
    }
  }

  const cantidad = Number(arg)

  if(!Number.isInteger(cantidad) || cantidad <= 0){
    throw new Error(
      `Argumento invalido ${arg}. Usa un entero positivo (ej. 1000) o deja vacio para usar los datos del dia 1`
    )
  }

  return{
    origen: cantidad,
    ventasGeneradas:generarVentas(cantidad)
  }
}

const {origen, ventasGeneradas} = resolverVentasDesdeArgs()
const reporte = generarReporte({
  ventas: ventasGeneradas,
   catalogo:catalogo,
    valorObjetivo:87000,
     cantidadDias:30,
      k: 7
}
)

//console.log("reporte utilizando argv------------");


//console.log({origen, totalVentasGeneradas: ventasGeneradas.length}, reporte)
