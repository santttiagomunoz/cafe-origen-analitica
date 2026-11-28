import { performance } from "node:perf_hooks";

// Ajusta estas rutas y nombres según tus archivos actuales
import { generarReporte as reporteV1 } from "./reporte2-d3.js";
import { generarVentas } from "./generador-d2.js";

function reporteV0({ ventas, catalogo, valorObjetivo, cantidadDias, k }) {
  // Aquí reúnes las versiones iniciales / no optimizadas que tengas dispersas
  // para que ejecuten las mismas tareas que reporteV1
  return {
    // ejemplo: clientesRecurrentes: clientesRecurrentesV0(ventas),
    totalVentas: ventas.length,
    meta: { catalogoLen: catalogo?.length ?? 0, valorObjetivo, cantidadDias, k },
  };
}

function medirMs(fn) {
  const inicio = performance.now();
  fn();
  const fin = performance.now();
  return Number((fin - inicio).toFixed(3));
}

function ejecutarBenchmark() {
  const configComun = {
    catalogo: [],
    valorObjetivo: 0,
    cantidadDias: 30,
    k: 7,
  };

  const resultados = [];

  for (const n of [10000, 100000]) {
    const ventas = generarVentas(n);
    const entrada = { ventas, ...configComun };

    const msV0 = medirMs(() => reporteV0(entrada));
    const msV1 = medirMs(() => reporteV1(entrada));

    resultados.push({
      ventas: n,
      v0_ms: msV0,
      v1_ms: msV1,
      diferencia_ms: Number((msV0 - msV1).toFixed(3)),
    });
  }

  console.table(resultados);
}

ejecutarBenchmark();