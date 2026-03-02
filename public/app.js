const contenedor = document.getElementById('contenedor');
const btnTodos = document.getElementById('btnTodos');
const btnDisponibles = document.getElementById('btnDisponibles');

const API_ESPACIOS = '/api/espacios';
const API_RESERVAS = '/api/reservas';

// Mapa: espacioId → reservaId
const reservasActivas = new Map();

/* 
   CARGAR ESPACIOS
*/
async function cargarEspacios(filtro = '') {
  try {
    const res = await fetch(`${API_ESPACIOS}${filtro}`);
    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    renderizarEspacios(data.data);

  } catch (error) {
    alert(error.message);
  }
}

/* 
   RENDERIZAR
*/
function renderizarEspacios(espacios) {
  contenedor.textContent = '';

  espacios.forEach(espacio => {
    const card = crearCard(espacio);
    contenedor.appendChild(card);
  });
}

/* 
   CREAR CARD
*/
function crearCard(espacio) {
  const card = document.createElement('div');
  card.classList.add('card');
  card.dataset.id = espacio._id;

  // Título
  const titulo = document.createElement('h3');
  titulo.textContent = espacio.nombre;

  // Tipo
  const tipo = document.createElement('p');
  tipo.textContent = `Tipo: ${espacio.tipo}`;

  // Precio
  const precio = document.createElement('p');
  precio.textContent = `Precio: $${espacio.precioPorHora}`;

  // Estado
  const estado = document.createElement('p');
  estado.classList.add('estado');
  actualizarClaseEstado(estado, espacio.estado);

  // Contenedor botones
  const contenedorBotones = document.createElement('div');
  contenedorBotones.classList.add('botones-card');

  const btnReservar = document.createElement('button');
  btnReservar.textContent = 'Reservar';
  btnReservar.disabled = espacio.estado !== 'DISPONIBLE';

  const btnCancelar = document.createElement('button');
  btnCancelar.textContent = 'Cancelar';
  btnCancelar.disabled = !reservasActivas.has(espacio._id);

  // Eventos
  btnReservar.addEventListener('click', () =>
    reservar(espacio._id, card, estado, btnReservar, btnCancelar)
  );

  btnCancelar.addEventListener('click', () =>
    cancelar(espacio._id, card, estado, btnReservar, btnCancelar)
  );

  contenedorBotones.appendChild(btnReservar);
  contenedorBotones.appendChild(btnCancelar);

  card.appendChild(titulo);
  card.appendChild(tipo);
  card.appendChild(precio);
  card.appendChild(estado);
  card.appendChild(contenedorBotones);

  return card;
}

/* 
   ACTUALIZAR CLASE DE ESTADO
*/
function actualizarClaseEstado(elementoEstado, estado) {
  elementoEstado.className = 'estado';

  if (estado === 'DISPONIBLE') {
    elementoEstado.textContent = 'Estado: DISPONIBLE';
    elementoEstado.classList.add('disponible');
  }

  if (estado === 'OCUPADO') {
    elementoEstado.textContent = 'Estado: OCUPADO';
    elementoEstado.classList.add('ocupado');
  }

  if (estado === 'MANTENIMIENTO') {
    elementoEstado.textContent = 'Estado: MANTENIMIENTO';
    elementoEstado.classList.add('mantenimiento');
  }
}

/* 
   RESERVAR
*/
async function reservar(espacioId, card, estadoTexto, btnReservar, btnCancelar) {
  try {
    const res = await fetch(API_RESERVAS, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ espacioId })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message);

    reservasActivas.set(espacioId, data.data._id);

    actualizarClaseEstado(estadoTexto, 'OCUPADO');
    btnReservar.disabled = true;
    btnCancelar.disabled = false;

  } catch (error) {
    alert(error.message);
  }
}

/* 
   CANCELAR
*/
async function cancelar(espacioId, card, estadoTexto, btnReservar, btnCancelar) {
  try {
    const reservaId = reservasActivas.get(espacioId);
    if (!reservaId) return;

    const res = await fetch(`${API_RESERVAS}/${reservaId}`, {
      method: 'DELETE'
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message);

    reservasActivas.delete(espacioId);

    actualizarClaseEstado(estadoTexto, 'DISPONIBLE');
    btnReservar.disabled = false;
    btnCancelar.disabled = true;

  } catch (error) {
    alert(error.message);
  }
}

/* 
   EVENTOS FILTROS
*/
btnTodos.addEventListener('click', () => cargarEspacios());

btnDisponibles.addEventListener('click', () =>
  cargarEspacios('?estado=DISPONIBLE')
);

/* 
   INICIO
*/
cargarEspacios();