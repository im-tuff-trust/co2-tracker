# ¿Es bueno nuestro pronóstico?
> Lo probamos con el pasado. Supera a las estimaciones sencillas a partir de dos años, y su rango ahora es honesto.

Un pronóstico solo vale algo si sabes cuánto suele equivocarse. Así que hicimos una prueba llamada **backtest**: fingir que estamos en 2015, ocultar todo lo posterior, pronosticar y comparar con lo que pasó de verdad. Lo hicimos para cada año de 2011 a 2015, en 103 países.

## ¿Cuánto se equivocó?
| Años de antelación | Nuestro pronóstico | Línea recta | Sin cambios |
|---|---|---|---|
| 1 | 4,1 % | 4,7 % | 3,9 % |
| 5 | 9,1 % | 10,2 % | 10,0 % |
| 10 | 14,1 % | 18,3 % | 19,8 % |

Las cifras son el error *típico* (mediana). Para el año siguiente, la estimación más simple, «igual que este año», es difícil de superar: las emisiones rara vez cambian mucho en un año. Por eso nuestro pronóstico empieza cerca de «igual que este año» y poco a poco pasa a una mezcla de tendencia amortiguada (ajustada desde 1990) y línea recta. Así iguala o supera a las dos estimaciones sencillas a partir de dos años, y para el año que viene queda apenas por detrás de «sin cambios». (Ajustamos la mezcla con pronósticos hechos de 2008 a 2010, así que esta prueba con 2011 a 2015 es justa.)

## Un rango honesto
Cada pronóstico trae un «rango probable» que debería contener el valor real el 80 % de las veces. El rango propio del modelo confiaba demasiado en sí mismo: a cinco años solo acertaba el **37 %**. ¿Por qué? El modelo aprende de años tranquilos, pero el mundo real tiene recesiones, una pandemia y leyes nuevas. Por eso ahora ampliamos el rango, más cuanto más lejos está el año. Ajustamos cuánto con pronósticos hechos de 2008 a 2015, y en esos años contiene cerca del **80 %** a cualquier distancia: algo menos en años de crisis y algo más en años tranquilos.

## ¿Por qué te lo contamos?
Porque todo pronóstico se equivoca de alguna manera, y lo honesto es mostrar cómo. Puedes comprobar cualquier país en la página **Precisión**: elige uno y mira lo que habríamos dicho en 2015.
