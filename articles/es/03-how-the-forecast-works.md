# Cómo funciona nuestro pronóstico a 10 años
> Dos modelos sencillos, promediados, y puestos a prueba con años que nunca habían visto.

Todos los pronósticos de esta web salen de una sola función, `forecast()`, en el archivo `final_project.py` del proyecto.

## Dos modelos, promediados
1. **Una tendencia amortiguada.** Este modelo sigue la dirección reciente de las emisiones de un país, pero supone que la tendencia se va **aplanando** con el tiempo en lugar de subir o bajar para siempre. Se ajusta con las emisiones desde el año 2000, en escala logarítmica, así que trabaja con cambios porcentuales y no con toneladas brutas.
2. **Una línea recta** trazada a través de los últimos 10 años.

El pronóstico que ves es **la media de los dos**. Promediar es un truco clásico de los pronósticos: cuando dos métodos cometen errores distintos, la media suele ser mejor que cualquiera de ellos.

## Cómo sabemos que funciona: el backtesting
Todavía no se puede comprobar un pronóstico para 2035. Así que **fingimos que estábamos en un año anterior**: ocultamos los datos posteriores, hicimos un pronóstico con lo que quedaba y lo comparamos con lo que pasó de verdad. Hacerlo con muchos países y años de partida mostró qué método cometía menos errores. También se probaron métodos más sofisticados (como los modelos ARIMA), y no ganaron.

## La zona sombreada
La banda sombreada de cada gráfico es un **rango del 80 %**: si el futuro se comporta como el pasado, el valor real debería caer dentro unas 8 de cada 10 veces. Se ensancha cuanto más lejos miramos, porque cuanto más lejos, menos certeza.

## Lo que no puede saber
Un pronóstico basado en tendencias pasadas no puede prever nuevas políticas, guerras, recesiones ni una pandemia. Tómalo como «hacia dónde vamos si nada cambia», y usa **¿Y si…?** para explorar lo que *podría* cambiar.
