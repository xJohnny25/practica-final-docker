const loadBtn = document.getElementById('loadBtn');
const status = document.getElementById('status');
const results = document.getElementById('results');

const API_URL = 'http://localhost:8080/alumnos';

loadBtn.addEventListener('click', async () => {
  status.textContent = 'Consultando backend...';
  results.innerHTML = '';

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const items = Array.isArray(data) ? data : data.data ?? [];

    if (!items.length) {
      status.textContent = 'La petición fue correcta, pero no hay datos para mostrar.';
      return;
    }

    items.forEach((item) => {
      const li = document.createElement('li');
      const pre = document.createElement('pre');
      const code = document.createElement('code');
      code.textContent = JSON.stringify(item, null, 2);
      pre.appendChild(code);
      li.appendChild(pre);
      results.appendChild(li);
    });

    status.textContent = `Consulta completada. Registros recibidos: ${items.length}`;
  } catch (error) {
    status.textContent = `Error al consultar el backend: ${error.message}`;
  }
});
