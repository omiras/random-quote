# Mostrar una cita al azar

Este ejercicio consiste en elegir una cita de un array de objetos al pulsar un botón y mostrar su texto y su autor en la página.

Puedes ver [la demo original](https://js-beginners.github.io/random-quotes-project/) para hacerte una idea del comportamiento.

## Qué incluye esta versión

- Un botón para mostrar otra cita.
- Dos nodos del DOM para el texto y el autor.
- Un array con diez citas en español de figuras de la literatura española.

## Estructura

- `index.html` contiene el botón, la cita inicial y su autor.
- `style.css` contiene los estilos propios de la página.
- `script.js` contiene los nodos seleccionados y el array `citas`. **Este es el único fichero que has de modificar.**

## Pasos a seguir

1. Abre `index.html` e identifica los nodos que corresponden a `boton`, `textoCita` y `autorCita`. Ya están guardados en constantes con `querySelector`.
2. Registra el evento `click` del botón con `addEventListener` y comprueba con un mensaje en la consola que se ejecuta.
3. Haz que el clic muestre siempre la primera cita. Lee `citas[0]` y asigna su `texto` y su `autor` a los nodos mediante `textContent`.
4. Sustituye el índice fijo por uno aleatorio. Usa el mismo objeto para actualizar el texto y el autor.

## Restricciones

1. Trabaja a partir del código inicial y usa los nodos guardados en las constantes.
2. Separa la acción del clic en una función pequeña.
3. Si usas la IA, pide ayuda para un paso concreto o un ejemplo parecido.

## Cómo acceder a las propiedades de una cita

Cada elemento del array es un objeto. Primero selecciona un elemento por su índice. Luego usa un punto seguido del nombre de la propiedad para leer su valor.

```js
const cita = citas[0];

console.log(cita.texto); // Texto de la primera cita
console.log(cita.autor); // Autor de esa misma cita
```

## Cómo obtener un índice aleatorio

```js
const indice = Math.floor(Math.random() * citas.length);
```

El índice resultante va de 0 a `citas.length - 1`.

## Cómo probarlo

1. Abre `index.html` con Live Server.
2. Haz clic varias veces en «Mostrar otra cita».
3. Comprueba que el texto y su autor se actualizan juntos. El azar puede elegir dos veces seguidas la misma cita.

## Fuentes de las citas

- Miguel de Cervantes, [*Don Quijote de la Mancha*, segunda parte, capítulo LVIII](https://cvc.cervantes.es/literatura/clasicos/quijote/edicion/parte2/cap58/default.htm).
- Antonio Machado, [*Campos de Castilla*, «Proverbios y cantares»](https://cervantesvirtual.com/obra-visor/campos-de-castilla-1907-1917-1146197/html/d8869fc9-35b6-4bdf-b486-d09a281bfd97_2.html).
- Rosalía de Castro, [*En las orillas del Sar*](https://www.cervantesvirtual.com/obra/dicen-que-no-hablan-las-plantas-ni-las-fuentes-ni-los-pajaros--0/).
- Gustavo Adolfo Bécquer, [*Rima XXI*](https://www.cervantesvirtual.com/portales/gustavo_adolfo_becquer/249368_libro_de_los_gorriones_21/).
- Pedro Calderón de la Barca, [*La vida es sueño*](https://www.cervantesvirtual.com/research/la-vida-es-sueno/8fc5e9b4-9859-11e1-b1fb-00163ebf5e63.pdf).
- Teresa de Jesús, [*Nada te turbe*](https://www.carmelitas.es/rincon-carmelita/rincon-carmelita-nada-te-turbe-santa-teresa-de-jesus-15-octubre-2022).
- Francisco de Quevedo, [*A una nariz*](https://www.cervantesvirtual.com/obra-visor/sonetos-de-quevedo--0/html/ffd3e310-82b1-11df-acc7-002185ce6064_4.html).
- Lope de Vega, [*Esto es amor, quien lo probó lo sabe*](https://www.cervantesvirtual.com/portales/refranes_dichos_proverbios_citas_adivinanzas/obra/esto-es-amor-quien-lo-probo-lo-sabe-contrafactum-de-baja-de-las-altas-cumbres/).
- José de Espronceda, [*Canción del pirata*](https://www.cervantesvirtual.com/obra-visor/cancion-del-pirata-1220118/html/2551680d-ec63-42cb-91a5-1008fe6261b7_2.html).
- Federico García Lorca, [*Romance sonámbulo*](https://www.cervantesvirtual.com/obra-visor/romancero-gitano-785135/html/569a3760-c5d5-4a76-b107-8e01dbb0d136_2.html).
