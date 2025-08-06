document.addEventListener("DOMContentLoaded", () => {
  // Crear usuario administrador predeterminado si no existe
  if (!localStorage.getItem('adminCreated')) {
    const adminUser = {
      id: 1,
      nombre: "Administrador",
      correo: "admin@example.com",
      contrasena: "admin123",
      rol: "admin",
      telefono: "+52 123-456-7890",
      direccion: "Calle Admin, Col. Administración, CP 00000, Ciudad, Estado, País",
      fechaRegistro: new Date().toISOString()
    };
    
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    usuarios.push(adminUser);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    localStorage.setItem('adminCreated', 'true');
  }
  
  // Actualizar UI según estado de sesión
  updateUI();
  
  // Manejo de login
  document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const correo = document.getElementById('loginEmail').value;
    const contrasena = document.getElementById('loginPassword').value;
    
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    const usuario = usuarios.find(u => u.correo === correo && u.contrasena === contrasena);
    
    if (usuario) {
      // Guardar sesión actual
      sessionStorage.setItem('usuarioActual', JSON.stringify(usuario));
      
      // Cerrar modal de login
      const loginModal = document.getElementById('loginModal');
      if (loginModal) loginModal.classList.remove('active');
      
      // Actualizar UI
      updateUI();
      
      // Mostrar mensaje según tipo de usuario
      if (usuario.rol === 'admin') {
        alert('Administrador logueado con éxito');
        // Mostrar panel admin
        document.getElementById('adminPanel').style.display = 'block';
      } else {
        alert(`${usuario.rol === 'cliente' ? 'Cliente' : 'Proveedor'} logueado con éxito`);
      }
    } else {
      alert('Credenciales incorrectas');
    }
  });
  
  // Logout
  document.getElementById('logoutLink')?.addEventListener('click', function(e) {
    e.preventDefault();
    sessionStorage.removeItem('usuarioActual');
    // Ocultar panel admin si está visible
    document.getElementById('adminPanel').style.display = 'none';
    updateUI();
    alert('Has cerrado sesión correctamente');
    window.location.href = 'index.html';
  });
  
  // Registro usuarios
  const formUsuario = document.getElementById("registroForm");

  if (formUsuario) {
    formUsuario.addEventListener("submit", (e) => {
      e.preventDefault();

      const nombre = document.getElementById("cliente_nombre").value.trim();
      const correo = document.getElementById("cliente_correo").value.trim();
      const lada = document.getElementById("cliente_lada").value.trim();
      const telefono = document.getElementById("cliente_telefono").value.trim();
      const contrasena = document.getElementById("cliente_contrasena").value;
      const confirmar = document.getElementById("cliente_confirmar").value;
      const referencias = document.getElementById("cliente_referencias").value.trim();
      const calle = document.getElementById("cliente_calle").value.trim();
      const numInt = document.getElementById("cliente_num_int").value.trim();
      const numExt = document.getElementById("cliente_num_ext").value.trim();
      const colonia = document.getElementById("cliente_colonia").value.trim();
      const cp = document.getElementById("cliente_cp").value.trim();
      const ciudad = document.getElementById("cliente_ciudad").value.trim();
      const estado = document.getElementById("cliente_estado").value.trim();
      const pais = document.getElementById("cliente_pais").value.trim();

      // Validaciones básicas
      if (nombre.length < 2 || !/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(nombre)) {
        alert("Nombre inválido, solo letras y mínimo 2 caracteres.");
        return;
      }

      const correoRegex = /^[a-zA-Z0-9._%+-]+@(hotmail\.com|gmail\.com|yahoo\.com)$/;
      if (!correoRegex.test(correo)) {
        alert("Correo inválido. Solo dominios: hotmail, gmail o yahoo.");
        return;
      }

      // Teléfono con formato 123-456-7890
      if (!/^\d{3}-\d{3}-\d{4}$/.test(telefono)) {
        alert("Teléfono inválido, formato: 123-456-7890");
        return;
      }

      if (contrasena.length < 6 || contrasena !== confirmar) {
        alert("Contraseñas no coinciden o son muy cortas (mín 6 caracteres).");
        return;
      }

      if (calle.length < 2) {
        alert("Calle inválida");
        return;
      }

      if (colonia.length < 2) {
        alert("Colonia inválida");
        return;
      }

      if (!/^\d{5}$/.test(cp)) {
        alert("Código postal debe ser 5 dígitos.");
        return;
      }

      if (ciudad.length < 3 || estado.length < 3 || pais.length < 3) {
        alert("Ciudad, Estado y País deben tener mínimo 3 letras.");
        return;
      }

      if (referencias.length > 0 && (/^\s|\s$/.test(referencias))) {
        alert("Referencias no deben comenzar o terminar con espacio.");
        return;
      }

      const direccion = [
        calle,
        numInt ? `Int. ${numInt}` : null,
        numExt ? `Ext. ${numExt}` : null,
        colonia,
        `CP ${cp}`,
        ciudad,
        estado,
        pais,
        referencias ? `Ref: ${referencias}` : null,
      ].filter(Boolean).join(", ");

      if (!confirm(`¿Confirmas registrar usuario con correo: ${correo}?`)) {
        return;
      }

      // Crear objeto de usuario
      const usuarioData = {
        id: Date.now(),
        nombre,
        correo,
        contrasena,
        telefono: `${lada} ${telefono}`,
        direccion,
        rol: "cliente",
        fechaRegistro: new Date().toISOString()
      };

      // Guardar en localStorage
      let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
      usuarios.push(usuarioData);
      localStorage.setItem('usuarios', JSON.stringify(usuarios));
      
      alert("Usuario registrado correctamente.");
      formUsuario.reset();
      mostrarUsuarios();
    });
  }

  // Registro proveedores
  const formProveedor = document.getElementById("registroProveedorForm");
  if (formProveedor) {
    formProveedor.addEventListener("submit", (e) => {
      e.preventDefault();

      const nombreEmpresa = document.getElementById("proveedor_nombre_empresa").value.trim();
      const correo = document.getElementById("proveedor_correo").value.trim();
      const lada = document.getElementById("proveedor_lada").value.trim();
      const telefono = document.getElementById("proveedor_telefono").value.trim();
      const contrasena = document.getElementById("proveedor_contrasena").value;
      const confirmar = document.getElementById("proveedor_confirmar").value;
      const referencias = document.getElementById("proveedor_referencias").value.trim();
      const calle = document.getElementById("proveedor_calle").value.trim();
      const numInt = document.getElementById("proveedor_num_int").value.trim();
      const numExt = document.getElementById("proveedor_num_ext").value.trim();
      const colonia = document.getElementById("proveedor_colonia").value.trim();
      const cp = document.getElementById("proveedor_cp").value.trim();
      const ciudad = document.getElementById("proveedor_ciudad").value.trim();
      const estado = document.getElementById("proveedor_estado").value.trim();
      const pais = document.getElementById("proveedor_pais").value.trim();

      if (nombreEmpresa.length < 2 || !/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(nombreEmpresa)) {
        alert("Nombre de empresa inválido, solo letras y mínimo 2 caracteres.");
        return;
      }

      const correoRegex = /^[a-zA-Z0-9._%+-]+@(hotmail\.com|gmail\.com|yahoo\.com)$/;
      if (!correoRegex.test(correo)) {
        alert("Correo inválido. Solo dominios: hotmail, gmail o yahoo.");
        return;
      }

      if (!/^\d{3}-\d{3}-\d{4}$/.test(telefono)) {
        alert("Teléfono inválido, formato: 123-456-7890");
        return;
      }

      if (contrasena.length < 6 || contrasena !== confirmar) {
        alert("Contraseñas no coinciden o son muy cortas (mín 6 caracteres).");
        return;
      }

      if (calle.length < 2) {
        alert("Calle inválida");
        return;
      }

      if (colonia.length < 2) {
        alert("Colonia inválida");
        return;
      }

      if (!/^\d{5}$/.test(cp)) {
        alert("Código postal debe ser 5 dígitos.");
        return;
      }

      if (ciudad.length < 3 || estado.length < 3 || pais.length < 3) {
        alert("Ciudad, Estado y País deben tener mínimo 3 letras.");
        return;
      }

      if (referencias.length > 0 && (/^\s|\s$/.test(referencias))) {
        alert("Referencias no deben comenzar o terminar con espacio.");
        return;
      }

      const direccion = [
        calle,
        numInt ? `Int. ${numInt}` : null,
        numExt ? `Ext. ${numExt}` : null,
        colonia,
        `CP ${cp}`,
        ciudad,
        estado,
        pais,
        referencias ? `Ref: ${referencias}` : null,
      ].filter(Boolean).join(", ");

      if (!confirm(`¿Confirmas registrar la empresa: ${nombreEmpresa}?`)) {
        return;
      }

      // Crear objeto de proveedor
      const proveedorData = {
        id: Date.now(),
        nombre: nombreEmpresa,
        correo,
        contrasena,
        telefono: `${lada} ${telefono}`,
        direccion,
        rol: "proveedor",
        fechaRegistro: new Date().toISOString()
      };

      // Guardar en localStorage
      let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
      usuarios.push(proveedorData);
      localStorage.setItem('usuarios', JSON.stringify(usuarios));
      
      alert("Proveedor registrado correctamente.");
      formProveedor.reset();
      mostrarProveedores();
    });
  }

  // Toggle entre formularios de registro
  document.getElementById('btnCliente')?.addEventListener('click', () => {
    document.getElementById('formCliente').style.display = 'block';
    document.getElementById('formProveedor').style.display = 'none';
  });
  
  document.getElementById('btnProveedor')?.addEventListener('click', () => {
    document.getElementById('formProveedor').style.display = 'block';
    document.getElementById('formCliente').style.display = 'none';
  });

  // Mostrar usuarios y proveedores registrados
  if (document.getElementById("listaUsuarios") && document.getElementById("listaProveedores")) {
    mostrarUsuarios();
    mostrarProveedores();
  }
});

// Función para actualizar la interfaz según el estado de sesión
function updateUI() {
  const usuario = JSON.parse(sessionStorage.getItem('usuarioActual'));
  const accountText = document.getElementById('accountText');
  const userName = document.getElementById('userName');
  const userEmail = document.getElementById('userEmail');
  
  if (usuario) {
    // Usuario autenticado
    if (accountText) accountText.textContent = 'Mi Cuenta';
    if (userName) userName.textContent = usuario.nombre;
    if (userEmail) userEmail.textContent = usuario.correo;
    
    // Mostrar opciones según rol
    const adminPanel = document.getElementById('adminPanel');
    if (adminPanel && usuario.rol === 'admin') {
        adminPanel.style.display = 'block';
    }
  } else {
    // Usuario no autenticado
    if (accountText) accountText.textContent = 'Iniciar Sesión';
    if (userName) userName.textContent = '';
    if (userEmail) userEmail.textContent = '';
    
    // Asegurarse de que el menú de cuenta esté cerrado
    const dropdown = document.getElementById('accountDropdown');
    if (dropdown) dropdown.classList.remove('active');
  }
}

function mostrarUsuarios() {
  const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
  const clientes = usuarios.filter(u => u.rol === 'cliente');
  const contenedor = document.getElementById("listaUsuarios");
  if (!contenedor) return;

  if (clientes.length === 0) {
    contenedor.innerHTML = "<p>No hay clientes registrados.</p>";
    return;
  }

  let tabla = `
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Nombre</th>
          <th>Correo</th>
          <th>Teléfono</th>
          <th>Dirección</th>
        </tr>
      </thead>
      <tbody>
  `;

  clientes.forEach((u, i) => {
    tabla += `
      <tr>
        <td>${i + 1}</td>
        <td>${u.nombre}</td>
        <td>${u.correo}</td>
        <td>${u.telefono}</td>
        <td>${u.direccion}</td>
      </tr>
    `;
  });

  tabla += "</tbody></table>";
  contenedor.innerHTML = tabla;
}

function mostrarProveedores() {
  const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
  const proveedores = usuarios.filter(u => u.rol === 'proveedor');
  const contenedor = document.getElementById("listaProveedores");
  if (!contenedor) return;

  if (proveedores.length === 0) {
    contenedor.innerHTML = "<p>No hay proveedores registrados.</p>";
    return;
  }

  let tabla = `
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Empresa</th>
          <th>Correo</th>
          <th>Teléfono</th>
          <th>Dirección</th>
        </tr>
      </thead>
      <tbody>
  `;

  proveedores.forEach((p, i) => {
    tabla += `
      <tr>
        <td>${i + 1}</td>
        <td>${p.nombre}</td>
        <td>${p.correo}</td>
        <td>${p.telefono}</td>
        <td>${p.direccion}</td>
      </tr>
    `;
  });

  tabla += "</tbody></table>";
  contenedor.innerHTML = tabla;
}

// Función para actualizar estadísticas
function updateAdminStats() {
    // Obtener usuarios registrados
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    const totalUsuarios = usuarios.length;
    
    // Actualizar UI
    document.getElementById('usersCount').textContent = totalUsuarios;
    
    // Simular otros datos
    document.getElementById('ordersToday').textContent = Math.floor(Math.random() * 20) + 5;
    document.getElementById('monthlyRevenue').textContent = 
        '$' + (Math.random() * 5000 + 1000).toFixed(2);
}

// Llamar a la función cuando se muestre el panel
document.addEventListener('DOMContentLoaded', function() {
    // Actualizar estadísticas cada 30 segundos si el panel es visible
    setInterval(() => {
        if (document.getElementById('adminPanel') && document.getElementById('adminPanel').style.display === 'block') {
            updateAdminStats();
        }
    }, 30000);
    
    // Actualizar al cargar si el panel es visible
    if (sessionStorage.getItem('adminAccess') === 'granted') {
        updateAdminStats();
    }
});