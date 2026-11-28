### mc-8.1-d2 
### tabla de funciones 

**funciones analitica**

|funcion|Que realiza|Big O Temporal|Big O espacial|Justificacion|operaciones con 10000|
|---|---|---|---|---|---|
|valorVenta()|devuelve el precio de un objeto por la cantidad de ese objeto|O(n)|O(n)|su complejidad temporal y espacial son lineales debido a que lo que devuelve es un arreglo, y este para su ejecucion y para su almacenamiento depende del tamanio de los datos que el arreglo contenga|2.637ms|
|totalVendido()|Calcula el total general de las ventas|O(n)|O(n)|su complejidad temporal y espacial son lineales por que la funcion valorVenta() devuelve un arreglo|2.892ms|
|unidadesVendidas()|Devuleve el total general de unidades|O(n)|O(1)|su complejidad temporal es lineal debido a que el tiempo de ejecucion depende del tamanio del arreglo y su complejidad espacial es constante porque solo devuelve la variable totalUnidades en cada ocacion|1.007ms|
|ventaMayor()|Devuelve la venta de mayor valor entre las ventas|O(n)|O(1)|su complejidad temporal es lineal debido a que el tiempo de ejecucion depende del tamanio del arreglo que recorre y su complejidad espacial es constante porque solo devuelve la variable mayorVenta en cada ocacion|2.04|
|ticketPromedio()|Devuelve el promedio general de las ventas|O(n)|O(n)|su complejidad temporal y espacial son lineales debido a que lo que devuelve es un arreglo, y este para su ejecucion y para su almacenamiento depende del tamanio de los datos que el arreglo contenga|2.04ms|
|promedioPorCiudad()|Devuelve el promedio de ventas por una ciudad especifica|O(n)|O(1)|su complejidad temporal es lineal debido a que el tiempo de ejecucion depende del tamanio del arreglo que reccore y su complejidad espacial es constante porque solo devuelve la variable cont en cada ocacion|8.122ms|
|ventasPorCiudad()|Devuelve el total de ventas por una ciudad especifica|O(n)|O(1)|su complejidad temporal es lineal debido a que el tiempo de ejecucion depende del tamanio del arreglo que recorre y su complejidad espacial es constante porque solo devuelve la variable totalVentaPorCiudad en cada ocacion|7.515ms|
|totalPorCiudad2()|Devuelve un objeto con el nombre de cada ciudad y el total para cada ciudad|O(n)|O(n)|su complejidad temporal y espacial son lineales debido a que lo que devuelve es un arreglo, y este para su ejecucion y para su almacenamiento depende del tamanio de los datos que el arreglo contenga|19.583ms|
|totalVendidoM()|Devuelve un el total general usando el metodo .reduce|O(1)|O(1)|su complejidad temporal y espacial es constante por que siempre me devuelve un numero(dato primitivo)|1.076ms|
|unidadesVendidasM()|Devuelve el total general de las unidades usando .reduce|O(1)|O(1)|su complejidad temporal y espacial es constante por que siempre me devuelve un numero(dato primitivo)|0.497ms|
|ventasPorCiudadM()|Devuelde el numero de ventas realizado por una ciudad especifica usando .filter y reduce|O(n)|O(n)|su complejidad temporal y espacial son lineales debido a que lo que devuelve es un arreglo, y este para su ejecucion y para su almacenamiento depende del tamanio de los datos que el arreglo contenga|8.25ms|
|totalPorCiudadM()|Devuelve un objeto ciudad y totalVendido para cada ciudad|O(n^2)|O(n)|su complejidad temporal es cuadratica debido a que se recorre un bucle dentro de otro y su complejidad espacial es lineal debido a que la cantidad de elementos que almacene depende del tamanio del arreglo que recorre|39.184ms|
|unidadesPorProducto()|Devuelve un objeto producto y cantidadVentas usando .Set .map .filter .reduce|O(n)|O(n)|su complejidad temporal es cuadratica debido a que se recorre un bucle dentro de otro y su complejidad espacial es lineal debido a que la cantidad de elementos que almacene depende del tamanio del arreglo que recorre|19.478ms|
|topProductosPorValor()|Devuelve un arreglo de objetos con las 3 ventas con mayor valor dentro de las ventas|O(n)|O(n)|su complejidad temporal y espacial son lineales debido a que lo que devuelve es un arreglo, y este para su ejecucion y para su almacenamiento depende del tamanio de los datos que el arreglo contenga|6.48ms|
|ventasDelDia()|Devuelve el numero de ventas realizado una fecha especifica|O(n)|O(n)|su complejidad temporal y espacial son lineales debido a que la funcion filter devulve un arreglo|0.5ms

### mc-8.2-d2
**funciones totalCiudad versionadas y funcion recurrente**


| funcion | Que realiza | Big O Temporal | Big O espacial | Justificacion | operaciones | Tiempo medido con 10,000 ventas | Proyeccion | Riesgos | Optimizacion |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `totalCiudad()` | Calcula el total vendido (`precio * cantidad`) en una ciudad encadenando `.map()`, `.filter()`, `.map()` y `.reduce()`. | $O(n)$ | $O(n)$ | Realiza 4 recorridos secuenciales ($4n \rightarrow O(n)$) y crea arreglos intermedios (objetos normalizados, filtrados y montos) proporcionales a `ventas`. | $\approx 4n$ pasos de arreglo + $n$ llamadas a `normalizar()` | `[Medir en tu máquina, típicamente pocos ms]` | $\approx 100\times$ el tiempo de 10,000 ventas (crecimiento lineal). | **Medio-bajo:** Escala lineal en tiempo, pero genera arreglos temporales que presionan memoria y *Garbage Collector*. | Evitar arreglos intermedios usando un solo recorrido o acumulador directo si buscas menor uso de memoria. |
| `totalCiudadUnaPasada()` | Valida entradas y suma `precio * cantidad` de las ventas que coinciden con `ciudad` normalizada en un solo ciclo. | $O(n)$ | $O(1)$ | Hace una sola pasada (`for...of`) con un acumulador numérico `totales` y variables locales sin crear arreglos ni mapas proporcionales a `n`. | $1$ recorrido de $n$ elementos + $n$ llamadas a `normalizar()` | `[Medir en tu máquina, típicamente más rápido que totalCiudad()]` | $\approx 100\times$ el tiempo de 10,000 ventas (crecimiento lineal). | **Bajo:** Mejor equilibrio entre tiempo lineal y memoria constante $O(1)$; vigilar solo el costo de `normalizar()` por iteración. | Si se consultan muchas ciudades sobre el mismo lote, pre-normalizar o agrupar por ciudad una sola vez. |
| `recurrentes()` | Identifica clientes que aparecen más de una vez en `ventas` sin duplicar el resultado. | $O(n^2)$ | $O(n)$ | Usa dos bucles anidados (`i` y `j = i + 1`) más `.includes()` sobre `recurrentes`, creciendo cuadráticamente con `n`. | $\frac{n(n-1)}{2}$ comparaciones de pares (más búsquedas en `recurrentes`) | `[Interpolable entre 263.592 ms (8k) y 959.108 ms (16k), ~350–450 ms]` | $\approx 10,000\times$ ($100^2$) el tiempo de 10,000 ventas (puede tardar decenas de minutos/horas en 1M). | **Crítico (mayor riesgo):** Al duplicar `n` el tiempo se cuadruplica ($\times 4$); bloquea el hilo principal con volúmenes altos. | Contar ocurrencias o registrar clientes ya vistos/agregados en una estructura de consulta rápida (`Set` o `Map`/`{}`) en una sola pasada $O(n)$. |


### mc-8.3-d2
### Proyeccion

Al pasar de **10.000** a **1.000.000** de ventas, el volumen crece **100 veces** ($k = 100$):

* **Funciones lineales $O(n)$ (`totalVendido`, `ventaMayor`, `ventasDelDia`, `totalCiudadCadena`, `totalCiudadUnaPasada`):** el tiempo crece aproximadamente $\times 100$ respecto a 10.000 ventas.
  * `totalVendido`: `[tiempo_10k * 100 ms]`
  * `ventaMayor`: `[tiempo_10k * 100 ms]`
  * `ventasDelDia`: `[tiempo_10k * 100 ms]`
  * `totalCiudadUnaPasada`: `[tiempo_10k * 100 ms]`
* **Funciones cuadráticas $O(n^2)$ (`clientesRecurrentes`):** el tiempo crece aproximadamente $\times 10.000$ ($100^2$) respecto a 10.000 ventas.
  * `clientesRecurrentes`: `[tiempo_10k * 10000 ms]`
* **Funciones logarítmicas / de ordenamiento $O(n \log n)$ (si aplica, como ordenamientos por producto/valor):** el tiempo crece cerca de $\times 150$ ($100 \times \frac{\log_2(1.000.000)}{\log_2(10.000)} \approx 150$).
---

### mc-8.4-d2
### Riesgos

El criterio para ordenar de **mayor a menor riesgo** ante el crecimiento de datos es **cómo escala el tiempo de ejecución y el consumo de memoria/recolector de basura a medida que $n$ aumenta**:

1. **`clientesRecurrentes` (Riesgo crítico — $O(n^2)$ temporal):** al duplicar o multiplicar los datos, las comparaciones crecen de forma cuadrática y pueden bloquear el hilo de ejecución con cientos de miles o un millón de ventas.
2. **Funciones $O(n)$ temporal con $O(n)$ espacial (`ventasDelDia`):** aunque su tiempo escala de forma lineal, crean arreglos intermedios proporcionales a $n$, aumentando el uso de memoria y el trabajo del *Garbage Collector*.
3. **Funciones $O(n)$ temporal con $O(1)$ espacial (`totalCiudadUnaPasada`, `ventaMayor`):** menor riesgo operativo; escalan linealmente en tiempo y mantienen constante la memoria auxiliar.
---

### mc-8.5-d2
### Plan de optimizacion

* **¿Qué trabajo se repite?** Por cada venta en la posición `i`, la versión actual vuelve a recorrer el resto del arreglo desde `j = i + 1` comparando clientes una y otra vez, y además revisa repetidamente si el cliente ya está en el arreglo de recurrentes.
* **¿Qué información se podría guardar para no buscarla de nuevo?** Durante una única pasada por `ventas`, se puede llevar la cuenta de cuántas veces aparece cada cliente en una estructura de consulta rápida (como un `Map` o un objeto diccionario) o guardar un conjunto (`Set`) de clientes ya vistos y otro conjunto de clientes ya añadidos a recurrentes, evitando re-recorrer el arreglo en cada iteración.

---

### mc-8.6-d2
### Observaciones

---

### mc-9.1-d3

|entradas|salidas|restricciones|restriccion|caso borde|
|---|---|---|
|arreglo de ventas|arreglo con los clientes que se repiten dentro del arreglo de ventas|sin duplicados y consistencia en el nombre del cliente|arregglo vacio[] , sin clientes repetidos [], cliente compra 3 veces o mas -> aparece una sola vez, un solo cliente en todas las ventas|

### mc-9.6-d3

#### intercambio de tiempo y memoria
al no tener que realizar un bucle dentro de otro para realizar las respectivas comparaciones i j, se disminuye a On la complejidad temporal y su espacial se mantiene en On

---

### mc-10.4-d3

### traza para 87000
|paso|p.precio|p.nombre|falta|vistos.has(falta)| vistos.set(p.precio, p)
|---|---|---|---|---|---|
|1|26000|Origen nariño 250 g|87000 - 26000 = 61000|vistos.has(26000) false|vistos.set(26000, Origen nariño 250)|
|2|42000|Origen Huila 500 g|87000 - 42000 = 45000|vistos.has(42000) false|vistos.set(45000, Origen Huila 250 g)|
|3|45000|Origen Sierra 500 g|87000 - 45000 = 42000|vistos.has(42000) true||


### traza para 61000
|paso|p.precio|p.nombre|falta|vistos.has(falta)| vistos.set(p.precio, p)
|---|---|---|---|---|---|
|1|26000|Origen nariño 250 g|61000 - 26000 = 35000|vistos.has(35000) false|vistos.set(26000, Origen nariño 250 g)|
|2|42000|Origen Huila 500 g|61000 - 42000 = 19000|vistos.has(19000) false|vistos.set(42000, Origen Huila 500 g)|
|3|45000|Origen Sierra 500 g|61000 - 45000 = 16000|vistos.has(16000) false|vistos.set(45000, Origen Sierra 500 g)|
|4|18000|Filtros de papel x100|61000 - 18000 = 43000|vistos.has(43000) false|vistos.set(18000, Filtros de papel x100)|
|5|35000|Taza de cerámica|61000 - 35000 = 26000|vistos.has(26000) true|Retorna [Origen Nariño 250 g, Taza de cerámica]|

### traza para 50000
|paso|p.precio|p.nombre|falta|vistos.has(falta)| vistos.set(p.precio, p)
|---|---|---|---|---|---|
|1|26000|Origen nariño 250 g|50000 - 26000 = 24000|vistos.has(24000) false|vistos.set(26000, Origen nariño 250 g)|
|2|42000|Origen Huila 500 g|50000 - 42000 = 8000|vistos.has(8000) false|vistos.set(42000, Origen Huila 500 g)|
|3|45000|Origen Sierra 500 g|50000 - 45000 = 5000|vistos.has(5000) false|vistos.set(45000, Origen Sierra 500 g)|
|4|18000|Filtros de papel x100|50000 - 18000 = 32000|vistos.has(32000) false|vistos.set(18000, Filtros de papel x100)|
|5|35000|Taza de cerámica|50000 - 35000 = 15000|vistos.has(15000) false|vistos.set(35000, Taza de cerámica)|
|6|79000|Origen Huila 1 kg|50000 - 79000 = -29000|vistos.has(-29000) false|vistos.set(79000, Origen Huila 1 kg)|
|7|95000|Prensa francesa|50000 - 95000 = -45000|vistos.has(-45000) false|vistos.set(95000, Prensa francesa)|
|8|120000|Molino manual|50000 - 120000 = -70000|vistos.has(-70000) false|vistos.set(120000, Molino manual)|

### mc-10.7-d3
### complejidad temporal funciones comboRegalo, productoEstrellaPorCiudad, primerClienteUnico

|funcion| complejidad temporal Big O| complejidad espacial Big O|
|---|---|---|
|comboRegaloFuerzaBruta| O n^2 | O (1) |
|comboRegalo| O n | O n|
|productoEstrellaPorCiudad|O n| O n |
|primerClienteUnico|O n | O n|


### mc-12.3-d3
### compracion rendimiento V0 y V1
|ventas|V0_ms|V1_ms|direferencia|
|---|---|---|---|
|10000|0.055|403.847|-403.792|
|100000|0.04|96454.751|-96454.711|


### mc-12.4-d3
### funciones nuevas
|funcion|Que realiza|Big O Temporal|Big O espacial|Justificacion|operaciones con 10000|
|---|---|---|---|---|---|
|mejorSemana|Encuentra el subarreglo de tamaño `k` con mayor suma acumulada usando ventana deslizante.|O(n)|O(1)|Calcula la suma inicial de `k` elementos y desliza la ventana restando el elemento que sale y sumando el que entra en un solo recorrido.|~2n ≈ 20.000 operaciones (para arreglo de 10.000)|
|mejorSenamaBruta|Encuentra el subarreglo de tamaño `k` con mayor suma recalculando la suma desde cero en cada inicio.|O(n · k)|O(1)|Por cada inicio posible recorre hasta `k` elementos para sumar la ventana.|Hasta ~10.000 × k|
|comboRegalo|Busca una pareja de productos del catálogo cuya suma coincida con el valor objetivo.|O(m) promedio / O(m log m)|O(m)|Usa estructura hash (`Map`/`Set`) para verificar complementos en un pase (o bien ordena + dos punteros, donde `m` es el tamaño del catálogo).|Depende del tamaño `m` del catálogo (no de 10.000 ventas)|
|comboRegaloFuerzaBruta|Busca una pareja de productos del catálogo que sume el valor objetivo probando combinaciones.|O(m²)|O(1)|Compara pares `(i, j)` con bucles anidados sobre el catálogo (`m` = tamaño del catálogo).|Hasta `m(m - 1)/2` pares en el catálogo|
|primerClienteUnico|Identifica el primer cliente en el historial de ventas que aparece exactamente una vez.|O(n)|O(u)|Cuenta frecuencias por cliente en un `Map` (`u` = clientes únicos) y luego devuelve el primero con conteo 1.|~2n ≈ 20.000 operaciones|
|productoEstrellaporCiudad|Determina el producto más frecuente o vendido por cada ciudad a partir de las ventas.|O(n)|O(c · p)|Agrupa y acumula por ciudad y producto en un recorrido lineal (`c` = ciudades, `p` = productos).|~n a 2n ≈ 10.000–20.000 operaciones|
