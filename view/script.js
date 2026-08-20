const API_URL = 'http://localhost:5000/api/contactos';

const formContacto = document.getElementById('formContacto');
const formTitulo = document.getElementById('formTitulo');
const contactoIdInput = document.getElementById('contactoId');
const nombreInput = document.getElementById('nombre');
const telefonoInput = document.getElementById('telefono');
const correoInput = document.getElementById('correo');
const empresaInput = document.getElementById('empresa');
const notasInput = document.getElementById('notas');
const btnCancelar = document.getElementById('btnCancelar');
const listaContactos = document.getElementById('listaContactos');
const mensajeDiv = document.getElementById('mensaje');
const loadingDiv = document.getElementById('loading');
const buscarNombreInput = document.getElementById('buscarNombre');
const btnBuscar = document.getElementById('btnBuscar');
const btnLimpiarBusqueda = document.getElementById('btnLimpiarBusqueda');


async function apiFetch(url, opciones = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...opciones,
  });

  const data = await res.json().catch(() => null); 

  if (!res.ok) {
    throw new Error(data?.mensaje || `Error ${res.status}`);
  }

  return data;
}

function mostrarMensaje(texto, tipo) {
  mensajeDiv.textContent = texto;

  mensajeDiv.className = `mensaje ${tipo}`;

  setTimeout(() => {
    mensajeDiv.className = 'mensaje oculto';
  }, 3000);
}

async function cargarContactos(nombre = '') {
  loadingDiv.classList.remove('oculto');

  listaContactos.innerHTML = '';

  try {
    const url = nombre ? `${API_URL}?nombre=${encodeURIComponent(nombre)}` : API_URL;

    const contactos = await apiFetch(url);

    renderContactos(contactos);
  } catch (error) {
    mostrarMensaje(`Error: ${error.message}`, 'error');

  } finally {
    loadingDiv.classList.add('oculto');
  }
}

function renderContactos(contactos) {
  listaContactos.innerHTML = '';

  if (contactos.length === 0) {

    listaContactos.innerHTML = '<tr><td colspan="6">No hay contactos.</td></tr>';
    return;
  }

  contactos.forEach((c) => {

    const fila = document.createElement('tr');

    fila.innerHTML = `
      <td>${c.nombre}</td>
      <td>${c.telefono}</td>
      <td>${c.correo || ''}</td>
      <td>${c.empresa || ''}</td>
      <td>${c.notas || ''}</td>
      <td>
        <button class="btn-editar" data-id="${c._id}">Editar</button>
        <button class="btn-eliminar" data-id="${c._id}">Eliminar</button>
      </td>
    `;

    listaContactos.appendChild(fila);
  });
}

// Crear o actualizar
formContacto.addEventListener('submit', async (e) => {
  e.preventDefault();

  const contacto = {
    nombre: nombreInput.value.trim(),
    telefono: telefonoInput.value.trim(),
    correo: correoInput.value.trim(),
    empresa: empresaInput.value.trim(),
    notas: notasInput.value.trim(),
  };

  const id = contactoIdInput.value;

  try {
    await apiFetch(id ? `${API_URL}/${id}` : API_URL, {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(contacto),
    });

    mostrarMensaje(id ? 'Contacto actualizado' : 'Contacto creado', 'exito');

    resetFormulario();
    cargarContactos();
  } catch (error) {
    mostrarMensaje(`Error: ${error.message}`, 'error');
  }
});

// eventos para editar/eliminar
listaContactos.addEventListener('click', async (e) => {
  const id = e.target.dataset.id;

  if (!id) return;

  if (e.target.classList.contains('btn-editar')) {
    editarContacto(id);
  }

  if (e.target.classList.contains('btn-eliminar')) {
    const confirmar = confirm('¿Estás seguro de que deseas eliminar este contacto?');
    if (confirmar) {
      eliminarContacto(id);
    }
  }
});

// Cargar datos 
async function editarContacto(id) {
  try {
    const c = await apiFetch(`${API_URL}/${id}`);

    contactoIdInput.value = c._id;
    nombreInput.value = c.nombre;
    telefonoInput.value = c.telefono;
    correoInput.value = c.correo || '';
    empresaInput.value = c.empresa || '';
    notasInput.value = c.notas || '';

    formTitulo.textContent = 'Editar Contacto';
    btnCancelar.classList.remove('oculto');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (error) {
    mostrarMensaje(`Error: ${error.message}`, 'error');
  }
}

// Eliminar contacto
async function eliminarContacto(id) {
  try {
    await apiFetch(`${API_URL}/${id}`, { method: 'DELETE' });

    mostrarMensaje('Contacto eliminado con éxito', 'exito');
    cargarContactos();
  } catch (error) {
    mostrarMensaje(`Error: ${error.message}`, 'error');
  }
}

// Cancelar edición
btnCancelar.addEventListener('click', resetFormulario);

function resetFormulario() {
  formContacto.reset();
  contactoIdInput.value = '';
  formTitulo.textContent = 'Nuevo Contacto';
  btnCancelar.classList.add('oculto');
}

// Búsqueda
btnBuscar.addEventListener('click', () => {

  cargarContactos(buscarNombreInput.value.trim());
  
});

buscarNombreInput.addEventListener('keyup', (e) => {
  
  if (e.key === 'Enter') {
    cargarContactos(buscarNombreInput.value.trim());
  }

});

btnLimpiarBusqueda.addEventListener('click', () => {
  buscarNombreInput.value = '';

  cargarContactos();
});

// Carga inicial
cargarContactos();