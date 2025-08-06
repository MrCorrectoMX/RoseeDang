document.addEventListener("DOMContentLoaded", () => {
  const formUsuario = document.getElementById("registroForm");

  formUsuario.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const lada = document.getElementById("lada").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const contrasena = document.getElementById("contrasena").value;
    const confirmar = document.getElementById("confirmar").value;
    const referencias = document.getElementById("referencias").value.trim();
    const calle = document.getElementById("calle").value.trim();
    const numInt = document.getElementById("num_int").value.trim();
    const numExt = document.getElementById("num_ext").value.trim();
    const colonia = document.getElementById("colonia").value.trim();
    const cp = document.getElementById("cp").value.trim();
    const ciudad = document.getElementById("ciudad").value.trim();
    const estado = document.getElementById("estado").value.trim();
    const pais = document.getElementById("pais").value.trim();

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

    let usuarios = JSON.parse(localStorage.getItem("usuariosRegistrados")) || [];
    usuarios.push({
      nombre,
      correo,
      direccion,
      telefono: `${lada} ${telefono}`,
    });
    localStorage.setItem("usuariosRegistrados", JSON.stringify(usuarios));

    alert("Usuario registrado correctamente");
    formUsuario.reset();
    mostrarUsuarios();
  });

  function mostrarUsuarios() {
    const usuarios = JSON.parse(localStorage.getItem("usuariosRegistrados")) || [];
    const div = document.getElementById("listaUsuarios");
    div.innerHTML = "";
    usuarios.forEach((u, i) => {
      const item = document.createElement("div");
      item.textContent = `${i + 1}. ${u.nombre} - ${u.correo} - ${u.telefono}`;
      div.appendChild(item);
    });
  }

  mostrarUsuarios();
});
