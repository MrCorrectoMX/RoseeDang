<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Catálogo de Productos</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.0/css/all.min.css">
    <style>
        /* Estilos generales */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        body {
            background-color: #f9f9f9;
            color: #333;
            line-height: 1.6;
        }
        
        /* Header */
        .contenidoPrincipal {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
        }
        
        .navegacionPrincipal {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 0;
            border-bottom: 1px solid #eee;
        }
        
        .navLogo {
            height: 60px;
        }
        
        .navMenu {
            display: flex;
            list-style: none;
        }
        
        .navMenu li {
            margin-left: 25px;
        }
        
        .navMenu a {
            text-decoration: none;
            color: #333;
            font-weight: 500;
            transition: color 0.3s;
        }
        
        .navMenu a:hover {
            color: #b94e48;
        }
        
        /* Catálogo */
        .catalogo {
            max-width: 1100px;
            margin: 40px auto;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 30px;
            padding: 0 20px;
        }

        .producto {
            background: #fff;
            border: 1px solid #eee;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 4px 10px rgba(0,0,0,0.05);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .producto:hover {
            transform: translateY(-5px);
            box-shadow: 0 6px 15px rgba(0,0,0,0.1);
        }

        .producto img {
            width: 100%;
            height: 200px;
            object-fit: cover;
            border-bottom: 1px solid #eee;
        }

        .producto-info {
            padding: 15px;
        }

        .producto-info h3 {
            color: #b94e48;
            margin-bottom: 5px;
            font-size: 1.2rem;
            min-height: 60px;
        }

        .producto-info p {
            color: #555;
            font-size: 0.95rem;
            margin-bottom: 10px;
        }

        .precio {
            font-weight: bold;
            color: #222;
            margin-bottom: 10px;
            font-size: 1.2rem;
        }

        .boton-comprar {
            display: inline-block;
            padding: 8px 15px;
            background: #b94e48;
            color: #fff;
            border-radius: 5px;
            text-decoration: none;
            transition: background 0.3s ease;
            font-weight: 500;
            border: none;
            cursor: pointer;
            width: 100%;
            text-align: center;
        }

        .boton-comprar:hover {
            background: #942f27;
        }
        
        .producto-detalle {
            display: flex;
            justify-content: space-between;
            font-size: 0.9rem;
            margin-bottom: 8px;
        }
        
        .producto-detalle span {
            background: #f5f5f5;
            padding: 3px 8px;
            border-radius: 4px;
        }
        
        .calificacion {
            color: #ffc107;
            margin-bottom: 10px;
        }
        
        .sin-stock {
            color: #dc3545;
            font-weight: 500;
            margin-top: 10px;
        }
        
        /* Footer */
        .piePagina {
            background: #333;
            color: #fff;
            text-align: center;
            padding: 20px 0;
            margin-top: 40px;
        }
        
        /* Filtros */
        .filtros {
            max-width: 1100px;
            margin: 20px auto;
            padding: 0 20px;
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            background: #fff;
            border-radius: 8px;
            padding: 15px;
            box-shadow: 0 2px 5px rgba(0,0,0,0.05);
        }
        
        .filtro-grupo {
            flex: 1;
            min-width: 150px;
        }
        
        .filtro-grupo label {
            display: block;
            margin-bottom: 5px;
            font-weight: 500;
            color: #555;
        }
        
        .filtro-grupo select, 
        .filtro-grupo input {
            width: 100%;
            padding: 8px;
            border: 1px solid #ddd;
            border-radius: 4px;
        }
        
        .boton-filtro {
            background: #b94e48;
            color: white;
            border: none;
            padding: 8px 15px;
            border-radius: 4px;
            cursor: pointer;
            align-self: flex-end;
        }
        
        .boton-filtro:hover {
            background: #942f27;
        }
        
        /* Mensaje de carga */
        .cargando {
            text-align: center;
            padding: 40px;
            grid-column: 1 / -1;
        }
        
        @media (max-width: 768px) {
            .navegacionPrincipal {
                flex-direction: column;
            }
            
            .navMenu {
                margin-top: 15px;
                flex-wrap: wrap;
                justify-content: center;
            }
            
            .navMenu li {
                margin: 5px 10px;
            }
            
            .filtros {
                flex-direction: column;
            }
        }
    </style>
</head>
<body>
    <header class="contenidoPrincipal">
        <nav class="navegacionPrincipal">
            <a href="index.html"><img src="Imagenes/logo.png" alt="Logo" class="navLogo"></a>
            <ul class="navMenu">
                <li><a href="calzadod.html">Mujer</a></li>
                <li><a href="calzadoh.html">Hombre</a></li>
                <li><a href="catalogo.php">Catálogo</a></li>
                <li><a href="contacto.html">Contacto</a></li>
            </ul>
        </nav>
    </header>

    <section class="contenidoPrincipal">
        <h2 style="text-align:center; color:#b94e48; margin:30px 0;">Catálogo de Calzado</h2>
        
        <!-- Filtros -->
        <div class="filtros">
            <div class="filtro-grupo">
                <label for="color">Color:</label>
                <select id="color">
                    <option value="">Todos los colores</option>
                    <option value="negro">Negro</option>
                    <option value="blanco">Blanco</option>
                    <option value="cafe">Café</option>
                    <option value="azul">Azul</option>
                    <option value="rojo">Rojo</option>
                </select>
            </div>
            
            <div class="filtro-grupo">
                <label for="talla">Talla:</label>
                <select id="talla">
                    <option value="">Todas las tallas</option>
                    <?php
                    for ($i = 20; $i <= 35; $i += 0.5) {
                        echo "<option value='$i'>$i</option>";
                    }
                    ?>
                </select>
            </div>
            
            <div class="filtro-grupo">
                <label for="precio">Precio máximo:</label>
                <select id="precio">
                    <option value="">Sin límite</option>
                    <option value="500">$500 MXN</option>
                    <option value="1000">$1,000 MXN</option>
                    <option value="1500">$1,500 MXN</option>
                    <option value="2000">$2,000 MXN</option>
                </select>
            </div>
            
            <button class="boton-filtro" onclick="filtrarProductos()">Aplicar Filtros</button>
        </div>

        <div class="catalogo">
            <?php
            // Configuración de la conexión a PostgreSQL
            $host = "localhost";
            $dbname = "zapateria";
            $user = "postgres";
            $password = "tu_contraseña"; // Cambiar por tu contraseña real
            
            try {
                // Crear conexión
                $conexion = pg_connect("host=$host dbname=$dbname user=$user password=$password");
                
                if (!$conexion) {
                    throw new Exception("Error de conexión: " . pg_last_error());
                }
                
                // Consulta para obtener hasta 50 productos activos
                $query = "SELECT * FROM productos 
                         WHERE estado_producto = true 
                         ORDER BY idproducto DESC 
                         LIMIT 50";
                
                $result = pg_query($conexion, $query);
                
                if (!$result) {
                    throw new Exception("Error en la consulta: " . pg_last_error($conexion));
                }
                
                // Verificar si hay resultados
                if (pg_num_rows($result) > 0) {
                    // Mostrar cada producto
                    while ($producto = pg_fetch_assoc($result)) {
                        $precio_formateado = number_format($producto['precio'], 2);
                        $disponible = ($producto['cantidad'] > 0);
                        
                        // Generar estrellas de calificación
                        $calificacion_html = '';
                        $calificacion = (int)$producto['calificacion'];
                        for ($i = 1; $i <= 5; $i++) {
                            if ($i <= $calificacion) {
                                $calificacion_html .= '<i class="fas fa-star"></i>';
                            } else {
                                $calificacion_html .= '<i class="far fa-star"></i>';
                            }
                        }
                        
                        echo '
                        <div class="producto">
                            <img src="Imagenes/producto' . $producto['idproducto'] . '.jpg" 
                                 alt="' . htmlspecialchars($producto['descripcion']) . '">
                            <div class="producto-info">
                                <h3>' . htmlspecialchars($producto['descripcion']) . '</h3>
                                <div class="producto-detalle">
                                    <span><i class="fas fa-palette"></i> ' . htmlspecialchars($producto['color']) . '</span>
                                    <span><i class="fas fa-ruler"></i> ' . $producto['talla'] . '</span>
                                </div>
                                <div class="calificacion">' . $calificacion_html . '</div>
                                <div class="precio">$' . $precio_formateado . ' MXN</div>';
                        
                        if ($disponible) {
                            echo '<button class="boton-comprar">Comprar</button>';
                        } else {
                            echo '<div class="sin-stock">Agotado</div>';
                        }
                        
                        echo '
                            </div>
                        </div>';
                    }
                } else {
                    echo '<div class="cargando"><p>No se encontraron productos en el catálogo.</p></div>';
                }
                
                // Cerrar conexión
                pg_close($conexion);
                
            } catch (Exception $e) {
                echo '<div class="cargando"><p>Error: ' . $e->getMessage() . '</p></div>';
            }
            ?>
        </div>
    </section>

    <footer class="piePagina">
        © 2025 Calzado Style. Todos los derechos reservados.
    </footer>

    <script>
        // Función para filtrar productos
        function filtrarProductos() {
            const color = document.getElementById('color').value;
            const talla = document.getElementById('talla').value;
            const precio = document.getElementById('precio').value;
            
            // Aquí iría la lógica para filtrar los productos
            // En una implementación real, esto haría una petición al servidor
            // o filtraría los productos ya cargados en el cliente
            
            alert(`Filtros aplicados:\nColor: ${color || 'Todos'}\nTalla: ${talla || 'Todas'}\nPrecio máximo: ${precio ? '$' + precio + ' MXN' : 'Sin límite'}`);
            
            // Esto es solo un ejemplo, en la práctica necesitarías:
            // 1. Recargar la página con parámetros de filtro
            // 2. O hacer una petición AJAX para actualizar los productos
        }
        
        // Ejemplo de función para agregar al carrito
        document.querySelectorAll('.boton-comprar').forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const producto = this.closest('.producto');
                const nombre = producto.querySelector('h3').textContent;
                alert(`"${nombre}" añadido al carrito`);
                // Aquí iría la lógica real para añadir al carrito
            });
        });
    </script>
</body>
</html>