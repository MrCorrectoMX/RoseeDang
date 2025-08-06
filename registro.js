document.addEventListener("DOMContentLoaded", () => {
    // Referencias a elementos
    const btnCliente = document.getElementById("btnCliente");
    const btnProveedor = document.getElementById("btnProveedor");
    const formCliente = document.getElementById("formCliente");
    const formProveedor = document.getElementById("formProveedor");
    const formUsuario = document.getElementById("registroForm");
    const formProv = document.getElementById("registroProveedorForm");
    
    // Alternar formularios
    btnCliente.addEventListener("click", () => {
        formCliente.style.display = "block";
        formProveedor.style.display = "none";
    });

    btnProveedor.addEventListener("click", () => {
        formCliente.style.display = "none";
        formProveedor.style.display = "block";
    });

    // Función para validar campos
    function validarCampo(valor, regex, min, max, mensaje, soloLetras = false) {
        if (valor.length < min) return `${mensaje} (mínimo ${min} caracteres)`;
        if (max && valor.length > max) return `${mensaje} (máximo ${max} caracteres)`;
        if (regex && !regex.test(valor)) return `${mensaje} (formato inválido)`;
        if (soloLetras && !/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(valor)) {
            return `${mensaje} (solo letras y espacios)`;
        }
        return null;
    }

    // Función para guardar usuario en localStorage
    function guardarUsuario(usuario, tipo) {
        const key = tipo === 'cliente' ? 'usuariosRegistrados' : 'proveedoresRegistrados';
        let usuarios = JSON.parse(localStorage.getItem(key)) || [];
        usuarios.push(usuario);
        localStorage.setItem(key, JSON.stringify(usuarios));
    }

    // Función para mostrar usuarios/proveedores
    function mostrarRegistros(tipo, elementoId) {
        const key = tipo === 'cliente' ? 'usuariosRegistrados' : 'proveedoresRegistrados';
        const registros = JSON.parse(localStorage.getItem(key)) || [];
        const div = document.getElementById(elementoId);
        div.innerHTML = "";
        
        registros.forEach((item, i) => {
            const elemento = document.createElement("div");
            elemento.textContent = `${i + 1}. ${item.nombre} - ${item.correo} - ${item.telefono}`;
            div.appendChild(elemento);
        });
    }

    // -------------------------------
    // REGISTRO DE CLIENTES
    // -------------------------------
    formUsuario.addEventListener("submit", (e) => {
        e.preventDefault();

        // Obtener valores de cliente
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

        // Validaciones
        const errores = [];
        
        // Validar nombre
        const errorNombre = validarCampo(
            nombre, 
            /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/, 
            2, 
            null, 
            "Nombre inválido",
            true
        );
        if (errorNombre) errores.push(errorNombre);
        
        // Validar correo
        const correoRegex = /^[a-zA-Z0-9._%+-]+@(hotmail\.com|gmail\.com|yahoo\.com)$/;
        if (!correoRegex.test(correo)) {
            errores.push("Correo inválido. Solo dominios: hotmail, gmail o yahoo.");
        }
        
        // Validar teléfono
        if (!/^\d{3}-\d{3}-\d{4}$/.test(telefono)) {
            errores.push("Teléfono inválido, formato: 123-456-7890");
        }
        
        // Validar contraseñas
        if (contrasena.length < 6) {
            errores.push("Contraseña debe tener al menos 6 caracteres");
        } else if (contrasena !== confirmar) {
            errores.push("Las contraseñas no coinciden");
        }
        
        // Validar dirección
        if (calle.length < 2) errores.push("Calle inválida");
        if (colonia.length < 2) errores.push("Colonia inválida");
        if (!/^\d{5}$/.test(cp)) errores.push("Código postal debe ser 5 dígitos");
        
        // Validar ciudad, estado y país
        const errorCiudad = validarCampo(ciudad, null, 3, null, "Ciudad inválida", true);
        if (errorCiudad) errores.push(errorCiudad);
        
        const errorEstado = validarCampo(estado, null, 3, null, "Estado inválido", true);
        if (errorEstado) errores.push(errorEstado);
        
        const errorPais = validarCampo(pais, null, 3, null, "País inválido", true);
        if (errorPais) errores.push(errorPais);
        
        // Validar referencias
        if (referencias && (/^\s|\s$/.test(referencias))) {
            errores.push("Referencias no deben comenzar o terminar con espacio");
        }
        
        // Mostrar errores si existen
        if (errores.length > 0) {
            alert(errores.join("\n"));
            return;
        }
        
        // Crear dirección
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

        // Crear objeto cliente
        const cliente = {
            nombre,
            correo,
            direccion,
            telefono: `${lada} ${telefono}`,
            rol: "cliente"
        };

        // Guardar y mostrar
        guardarUsuario(cliente, "cliente");
        alert("Cliente registrado correctamente");
        formUsuario.reset();
        mostrarRegistros("cliente", "listaUsuarios");
    });

    // -------------------------------
    // REGISTRO DE PROVEEDORES
    // -------------------------------
    formProv.addEventListener("submit", (e) => {
        e.preventDefault();

        // Obtener valores de proveedor
        const nombre = document.getElementById("proveedor_nombre_empresa").value.trim();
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

        // Validaciones
        const errores = [];
        
        // Validar nombre
        const errorNombre = validarCampo(
            nombre, 
            /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/, 
            2, 
            null, 
            "Nombre inválido",
            true
        );
        if (errorNombre) errores.push(errorNombre);
        
        // Validar correo
        const correoRegex = /^[a-zA-Z0-9._%+-]+@(hotmail\.com|gmail\.com|yahoo\.com)$/;
        if (!correoRegex.test(correo)) {
            errores.push("Correo inválido. Solo dominios: hotmail, gmail o yahoo.");
        }
        
        // Validar teléfono
        if (!/^\d{3}-\d{3}-\d{4}$/.test(telefono)) {
            errores.push("Teléfono inválido, formato: 123-456-7890");
        }
        
        // Validar contraseñas
        if (contrasena.length < 6) {
            errores.push("Contraseña debe tener al menos 6 caracteres");
        } else if (contrasena !== confirmar) {
            errores.push("Las contraseñas no coinciden");
        }
        
        // Validar dirección
        if (calle.length < 2) errores.push("Calle inválida");
        if (colonia.length < 2) errores.push("Colonia inválida");
        if (!/^\d{5}$/.test(cp)) errores.push("Código postal debe ser 5 dígitos");
        
        // Validar ciudad, estado y país
        const errorCiudad = validarCampo(ciudad, null, 3, null, "Ciudad inválida", true);
        if (errorCiudad) errores.push(errorCiudad);
        
        const errorEstado = validarCampo(estado, null, 3, null, "Estado inválido", true);
        if (errorEstado) errores.push(errorEstado);
        
        const errorPais = validarCampo(pais, null, 3, null, "País inválido", true);
        if (errorPais) errores.push(errorPais);
        
        // Validar referencias
        if (referencias && (/^\s|\s$/.test(referencias))) {
            errores.push("Referencias no deben comenzar o terminar con espacio");
        }
        
        // Mostrar errores si existen
        if (errores.length > 0) {
            alert(errores.join("\n"));
            return;
        }
        
        // Crear dirección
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

        // Crear objeto proveedor
        const proveedor = {
            nombre,
            correo,
            direccion,
            telefono: `${lada} ${telefono}`,
            rol: "proveedor"
        };

        // Guardar y mostrar
        guardarUsuario(proveedor, "proveedor");
        alert("Proveedor registrado correctamente");
        formProv.reset();
        mostrarRegistros("proveedor", "listaProveedores");
    });

    // Mostrar registros al cargar la página
    mostrarRegistros("cliente", "listaUsuarios");
    mostrarRegistros("proveedor", "listaProveedores");
});