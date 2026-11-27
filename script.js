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
  },
  {
    texto: 'Poesía... eres tú.',
    autor: 'Gustavo Adolfo Bécquer'
  },
  {
    texto: 'Que toda la vida es sueño, y los sueños, sueños son.',
    autor: 'Pedro Calderón de la Barca'
  },
  {
    texto: 'Nada te turbe, nada te espante.',
    autor: 'Teresa de Jesús'
  },
  {
    texto: 'Érase un hombre a una nariz pegado…',
    autor: 'Francisco de Quevedo'
  },
  {
    texto: 'Esto es amor: quien lo probó lo sabe.',
    autor: 'Lope de Vega'
  },
  {
    texto: 'Que es mi barco mi tesoro…',
    autor: 'José de Espronceda'
  },
  {
    texto: 'Verde que te quiero verde.',
    autor: 'Federico García Lorca'
  }
];

function mostrarCita() {
  const indice = Math.floor(Math.random() * citas.length);
  const cita = citas[indice];

  textoCita.textContent = cita.texto;
  autorCita.textContent = cita.autor;
}

boton.addEventListener('click', mostrarCita);
