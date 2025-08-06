document.addEventListener("DOMContentLoaded", () => {
  const selectProveedor = document.getElementById("proveedor");
  const form = document.getElementById("formFactura");
  const productosDiv = document.getElementById("productos");
  const btnAgregar = document.getElementById("agregarProducto");

  // cargar proveedores
  const proveedores = JSON.parse(localStorage.getItem("proveedoresRegistrados")) || [];
  if (proveedores.length === 0) {
    alert("⚠️ No hay proveedores registrados. Por favor, regístrelos primero.");
  } else {
    proveedores.forEach(p => {
      const option = document.createElement("option");
      option.value = p.empresa;
      option.textContent = p.empresa;
      selectProveedor.appendChild(option);
    });
  }

  // función para crear un producto
  function crearProducto() {
    const div = document.createElement("div");
    div.classList.add("producto");
    div.style.display = "flex";
    div.style.gap = "10px";
    div.style.marginBottom = "10px";

    div.innerHTML = `
      <input type="text" placeholder="Nombre del producto" class="nombre" required style="flex:2; padding:6px;">
      <input type="number" placeholder="Cantidad" class="cantidad" required style="flex:1; padding:6px;">
      <input type="number" placeholder="Precio unitario" class="precio" required style="flex:1; padding:6px;">
      <button type="button" class="eliminar boton" style="padding:4px 10px;">❌</button>`;

    div.querySelector(".eliminar").addEventListener("click", () => div.remove());
    productosDiv.appendChild(div);
  }

  // crear al menos 1 producto al inicio
  crearProducto();

  btnAgregar.addEventListener("click", crearProducto);

  // al enviar la factura
  form.addEventListener("submit", e => {
    e.preventDefault();

    const proveedor = selectProveedor.value;
    if (!proveedor) {
      alert("Por favor selecciona un proveedor.");
      return;
    }

    const productos = [];
    let total = 0;

    document.querySelectorAll(".producto").forEach(p => {
      const nombre = p.querySelector(".nombre").value.trim();
      const cantidad = parseInt(p.querySelector(".cantidad").value);
      const precio = parseFloat(p.querySelector(".precio").value);

      if (!nombre || isNaN(cantidad) || isNaN(precio)) {
        return; // ignora productos incompletos
      }

      const subtotal = cantidad * precio;
      total += subtotal;

      productos.push({ nombre, cantidad, precio, total: subtotal });
    });

    if (productos.length === 0) {
      alert("Agrega al menos un producto válido.");
      return;
    }

    const factura = {
      id: Date.now(),
      proveedor,
      fecha: new Date().toISOString().split("T")[0],
      productos,
      total
    };

    const facturas = JSON.parse(localStorage.getItem("facturas")) || [];
    facturas.push(factura);
    localStorage.setItem("facturas", JSON.stringify(facturas));

    alert("✅ Factura registrada correctamente.");
    form.reset();
    productosDiv.innerHTML = "";
    crearProducto(); // deja uno vacío para seguir
  });
});
