// Verificar estado de administrador al cargar cada página
document.addEventListener('DOMContentLoaded', () => {
    // Verificar acceso de admin
    const isAdmin = sessionStorage.getItem('adminAccess') === 'granted';
    
    // Mostrar elementos especiales para admin
    if (isAdmin) {
        // Mostrar banner de admin
        const adminBanner = document.createElement('div');
        adminBanner.id = 'admin-banner';
        adminBanner.innerHTML = `
            <div style="background: #b94e48; color: white; padding: 10px; text-align: center;">
                <strong>MODO ADMINISTRADOR ACTIVADO</strong> | 
                <a href="admin.html" style="color: white; text-decoration: underline;">Panel Completo</a> | 
                <a href="#" id="exit-admin" style="color: white; text-decoration: underline;">Salir del modo admin</a>
            </div>
        `;
        document.body.insertBefore(adminBanner, document.body.firstChild);
        
        // Añadir botón de salida
        document.getElementById('exit-admin').addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.removeItem('adminAccess');
            location.reload();
        });
        
        // Mostrar controles especiales en cada página
        mostrarControlesAdmin();
    }
});

// Función para añadir controles específicos por página
function mostrarControlesAdmin() {
    const path = window.location.pathname.split('/').pop();
    
    switch(path) {
        case 'index.html':
            mostrarControlesIndex();
            break;
        case 'catalogo.html':
            mostrarControlesCatalogo();
            break;
        case 'contacto.html':
            mostrarControlesContacto();
            break;
        // Añade más casos según tus páginas
    }
}

// Controles para index.html
function mostrarControlesIndex() {
    // Ejemplo: Añadir acceso rápido a estadísticas
    const adminStats = document.createElement('div');
    adminStats.id = 'admin-stats';
    adminStats.style.margin = '20px auto';
    adminStats.style.maxWidth = '800px';
    adminStats.innerHTML = `
        <h3>Acceso Rápido Admin</h3>
        <div style="display: flex; justify-content: center; gap: 10px; margin: 15px 0;">
            <button class="admin-btn" onclick="location.href='admin.html'">Panel Admin</button>
            <button class="admin-btn" onclick="location.href='registro.html'">Registrar Usuario</button>
        </div>
    `;
    
    const mainContent = document.querySelector('main') || document.body;
    mainContent.insertBefore(adminStats, mainContent.firstChild);
    
    // Actualizar estadísticas
    actualizarEstadisticas();
}

// Controles para catalogo.html
function mostrarControlesCatalogo() {
    // Añadir barra de herramientas de administración
    const adminTools = document.createElement('div');
    adminTools.id = 'admin-tools';
    adminTools.style.backgroundColor = '#f8f9fa';
    adminTools.style.padding = '15px';
    adminTools.style.borderBottom = '2px solid #b94e48';
    adminTools.style.marginBottom = '20px';
    adminTools.innerHTML = `
        <h3 style="color: #b94e48; margin-top: 0;">Herramientas de Administración</h3>
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
            <button class="admin-btn" onclick="nuevoProducto()"> Nuevo Producto</button>
            <button class="admin-btn" onclick="editarProductos()"> Editar Productos</button>
            <button class="admin-btn" onclick="gestionInventario()"> Gestión de Inventario</button>
            <button class="admin-btn" onclick="verEstadisticas()"> Ver Estadísticas</button>
        </div>
    `;
    
    const header = document.querySelector('header');
    if (header) {
        header.insertAdjacentElement('afterend', adminTools);
    } else {
        document.body.insertBefore(adminTools, document.body.firstChild);
    }
    
    // Añadir controles a cada producto
    document.querySelectorAll('.producto').forEach(producto => {
        const adminControls = document.createElement('div');
        adminControls.className = 'admin-controls';
        adminControls.style.marginTop = '10px';
        adminControls.style.display = 'flex';
        adminControls.style.gap = '5px';
        adminControls.innerHTML = `
            <button class="btn-sm" onclick="editarProducto(this)">Editar</button>
            <button class="btn-sm" onclick="eliminarProducto(this)">Eliminar</button>
        `;
        producto.appendChild(adminControls);
    });
}

// Controles para contacto.html
function mostrarControlesContacto() {
    // Añadir acceso a mensajes de contacto
    const contactAdmin = document.createElement('div');
    contactAdmin.style.background = '#f8f9fa';
    contactAdmin.style.padding = '15px';
    contactAdmin.style.borderRadius = '8px';
    contactAdmin.style.margin = '20px 0';
    contactAdmin.innerHTML = `
        <h3 style="color: #b94e48; margin-top: 0;">Administración de Contactos</h3>
        <button class="admin-btn" onclick="verMensajes()">📨 Ver Mensajes Recibidos</button>
        <button class="admin-btn" onclick="configurarContacto()">⚙️ Configurar Información de Contacto</button>
    `;
    
    const contactForm = document.querySelector('form') || document.querySelector('main');
    if (contactForm) {
        contactForm.parentNode.insertBefore(contactAdmin, contactForm);
    }
}

// Funciones de ejemplo para los controles
function actualizarEstadisticas() {
    // Lógica para actualizar estadísticas
}

function nuevoProducto() {
    alert('Función: Crear nuevo producto');
    // Lógica para añadir nuevo producto
}

function editarProductos() {
    alert('Modo edición de productos activado');
    // Lógica para editar productos
}

// Estilos comunes para elementos de admin
const adminStyles = document.createElement('style');
adminStyles.innerHTML = `
    .admin-btn {
        background-color: #b94e48;
        color: white;
        border: none;
        padding: 8px 15px;
        border-radius: 4px;
        cursor: pointer;
        transition: background 0.3s;
    }
    
    .admin-btn:hover {
        background-color: #9a3e39;
    }
    
    .btn-sm {
        background-color: #6c757d;
        color: white;
        border: none;
        padding: 5px 10px;
        border-radius: 3px;
        cursor: pointer;
        font-size: 0.8rem;
    }
    
    .btn-sm:hover {
        background-color: #5a6268;
    }
    
    #admin-banner {
        position: sticky;
        top: 0;
        z-index: 1000;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    }
`;
document.head.appendChild(adminStyles);