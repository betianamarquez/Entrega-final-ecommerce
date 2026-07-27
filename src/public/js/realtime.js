const socket = io();

const form = document.getElementById("formProducto");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const producto = {
        title: document.getElementById("title").value,
        price: Number(document.getElementById("price").value)
    };

    socket.emit("nuevoProducto", producto);

    form.reset();
});

// Recibir la lista actualizada de productos
socket.on("actualizarProductos", (products) => {

    const lista = document.getElementById("listaProductos");

    lista.innerHTML = "";

    products.forEach(product => {

        lista.innerHTML += `
            <li>
                ${product.title} - $${product.price}
                <button onclick="eliminarProducto(${product.id})">
                    Eliminar
                </button>
            </li>
        `;

    });

});

// Enviar el evento para eliminar un producto
function eliminarProducto(id) {
    socket.emit("eliminarProducto", id);
}