---
name: partir-en-entregas
description: "Usar sin que la pidan cuando un trabajo ya está claro y no cabe en un solo PR. Lo parte en entregas chicas, con su orden, su dueño y su forma de apagarse."
---

# Partir en entregas

Entra cuando ya se sabe qué se va a construir. Si el pedido todavía no está claro, primero `afinar-el-encargo`. Si falta escoger la arquitectura, primero `disenar-antes-de-construir`.

## Cómo se parte
1. **Cada PR hace una sola cosa,** se puede revisar solo y deja el sistema funcionando aunque el siguiente se tarde una semana.
2. **Primero lo que nadie nota:** base de datos, después servidor, después pantalla y al final el interruptor.
3. **Lo más dudoso va al principio.** Si algo puede tirar el plan, se averigua en la primera entrega, no en la última.
4. **Lo que mueve dinero o llega a clientes nace apagado,** con interruptor.
5. **Más de unas 400 líneas de cambio** es señal de que se puede partir otra vez.

## El orden y quién hace qué
| # | Entrega | Depende de | Qué se podrá ver al terminar | Archivos compartidos |
|---|---|---|---|---|
| 1 | Guardar el motivo del rechazo | nada | El motivo en la base | migración |
| 2 | Enseñarlo al equipo | 1 | El motivo en la ficha | ninguno |

- Lo que no depende entre sí va en paralelo, con un agente por entrega.
- Lo compartido, como migraciones, contratos y permisos, tiene un solo dueño a la vez. Los demás lo saben antes de empezar.
- Nadie arregla de paso lo que encontró en la parte de otro: lo avisa.

## Mientras avanza
La lista de entregas se mantiene al día en palabras simples. Si una cambia lo que harán las siguientes, se rehace la lista en vez de forzar el plan.

## Qué contestas
La tabla, cuál va primero y por qué. Si todo cabe en un solo PR, dilo y no lo partas.
