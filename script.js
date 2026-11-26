const boton = document.querySelector('#btn');
const textoCita = document.querySelector('#texto-cita');
const autorCita = document.querySelector('#autor-cita');

const citas = [
  {
    texto: 'La libertad, Sancho, es uno de los más preciosos dones que a los hombres dieron los cielos.',
    autor: 'Miguel de Cervantes'
  },
  {
    texto: 'Caminante, no hay camino, se hace camino al andar.',
    autor: 'Antonio Machado'
  },
  {
    texto: 'Dicen que no hablan las plantas, ni las fuentes, ni los pájaros…',
    autor: 'Rosalía de Castro'
  }
];

function mostrarCita() {
  const indice = Math.floor(Math.random() * citas.length);
  const cita = citas[indice];

  textoCita.textContent = cita.texto;
  autorCita.textContent = cita.autor;
}

boton.addEventListener('click', mostrarCita);
