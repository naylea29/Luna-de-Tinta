// Memoria del carrito de compras
let carrito = [];

// Función para cambiar de sección (Pestañas del menú)
function mostrarSeccion(idSeccion) {
    // Ocultar todas las secciones
    const secciones = document.querySelectorAll('.seccion');
    secciones.forEach(seccion => seccion.classList.remove('activa'));

    // Mostrar la sección seleccionada
    document.getElementById(idSeccion).classList.add('activa');

    // Actualizar enlaces activos en el menú
    const enlaces = document.querySelectorAll('nav ul li a');
    enlaces.forEach(enlace => enlace.classList.remove('activo'));
    
    event.target.classList.add('activo');
    
    // Si abren el carrito, actualizar su contenido visual
    if (idSeccion === 'carrito') {
        actualizarCarritoUI();
    }

    // Subir al inicio de la página al cambiar de sección
    window.scrollTo(0, 0);
}

// Función para agregar productos al carrito
function agregarAlCarro(nombre, precio) {
    // Buscar si el producto ya está en el carrito
    let productoExistente = carrito.find(item => item.nombre === nombre);
    
    if (productoExistente) {
        productoExistente.cantidad += 1;
    } else {
        carrito.push({ nombre: nombre, precio: precio, cantidad: 1 });
    }

    // Actualizar el número flotante del carrito en el menú
    actualizarContador();
    
    // Mostrar la notificación flotante tal como pediste
    mostrarNotificacion();
}

// Actualizar el numerito en el menú de la esquina superior
function actualizarContador() {
    let totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    document.getElementById('contador-carrito').innerText = totalItems;
}

// Mostrar notificación en pantalla
function mostrarNotificacion() {
    const noti = document.getElementById('notificacion');
    noti.classList.add('mostrar');
    setTimeout(() => {
        noti.classList.remove('mostrar');
    }, 2500);
}

// Renderizar o pintar los productos dentro de la sección Carrito
function actualizarCarritoUI() {
    const listaCarrito = document.getElementById('lista-carrito');
    const seccionTotal = document.getElementById('seccion-total');
    
    if (carrito.length === 0) {
        listaCarrito.innerHTML = '<p class="carrito-vacio">Tu carrito está vacío.</p>';
        seccionTotal.style.display = 'none';
        return;
    }

    listaCarrito.innerHTML = '';
    let totalPrecio = 0;

    carrito.forEach(item => {
        let subtotal = item.precio * item.cantidad;
        totalPrecio += subtotal;

        let divItem = document.createElement('div');
        divItem.classList.add('carrito-item');
        divItem.innerHTML = `
            <div>
                <strong>${item.nombre}</strong>
                <br><small>$${item.precio.toFixed(2)} MXN c/u</small>
            </div>
            <div>
                <span>Cantidad: ${item.cantidad}</span>
                <br><strong>$${subtotal.toFixed(2)} MXN</strong>
            </div>
        `;
        listaCarrito.appendChild(divItem);
    });

    document.getElementById('precio-total').innerText = `$${totalPrecio.toFixed(2)} MXN`;
    seccionTotal.style.display = 'block';
}

// Vaciar carrito
function vaciarCarrito() {
    carrito = [];
    actualizarContador();
    actualizarCarritoUI();
}

// Finalizar compra
function finalizarCompra() {
    if (carrito.length === 0) return;
    alert('¡Gracias por tu compra en Luna de Tinta! Tu pedido mágico está en camino.');
    vaciarCarrito();
    mostrarSeccion('inicio');
}