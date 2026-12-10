# ¿Es bueno nuestro pronóstico?
> Lo probamos con el pasado. Supera a las estimaciones sencillas pasados unos años, pero confía demasiado en sí mismo.

Un pronóstico solo vale algo si sabes cuánto suele equivocarse. Así que hicimos una prueba llamada **backtest**: fingir que estamos en 2015, ocultar todo lo posterior, pronosticar y comparar con lo que pasó de verdad. Lo hicimos para cada año de 2011 a 2015, en 103 países.

## ¿Cuánto se equivocó?
| Años de antelación | Nuestro pronóstico | Línea recta | Sin cambios |
|---|---|---|---|
| 1 | 5,0 % | 4,7 % | 3,9 % |
| 5 | 8,9 % | 10,2 % | 10,0 % |
| 10 | 16,0 % | 18,3 % | 19,8 % |

Las cifras son el error *típico* (mediana). Para el año siguiente, la estimación más simple, «igual que este año», es difícil de superar: las emisiones rara vez cambian mucho en un año. Pero a partir de unos cuatro años, nuestra mezcla de tendencia amortiguada y línea recta gana.

## Demasiado seguro de sí mismo
Cada pronóstico trae un «rango probable» que debería contener el valor real el 80 % de las veces. En la prueba, a cinco años solo lo hizo el **36 %**. ¿Por qué? El modelo aprende de años tranquilos, pero el mundo real tiene recesiones, una pandemia y leyes nuevas. Así que toma el rango como *lo mínimo que podría variar el futuro*, no como una promesa.

## ¿Por qué te lo contamos?
Porque todo pronóstico se equivoca de alguna manera, y lo honesto es mostrar cómo. Puedes comprobar cualquier país en la página **Precisión**: elige uno y mira lo que habríamos dicho en 2015.
