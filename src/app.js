require("dotenv").config();

const express = require("express");
const handlebars = require("express-handlebars");
const { Server } = require("socket.io");
const http = require("http");
const path = require("path");
const dns = require("dns");

const connectDB = require("./config/db");

const ProductManager = require("./managers/ProductManager");

// Routers
const viewsRouter = require("./routes/views.router");
const productsRouter = require("./routes/products.router");
const cartsRouter = require("./routes/carts.router");


const app = express();

const server = http.createServer(app);

const io = new Server(server);


// Manager productos
const manager = new ProductManager();


// Middlewares
app.use(express.json());
app.use(express.urlencoded({
    extended: true
}));


// Archivos públicos
app.use(express.static(
    path.join(__dirname, "public")
));


// Handlebars
app.engine(
    "handlebars",
    handlebars.engine()
);

app.set(
    "view engine",
    "handlebars"
);

app.set(
    "views",
    path.join(__dirname, "views")
);


// Socket.io disponible
app.set(
    "io",
    io
);


// Rutas
app.use(
    "/",
    viewsRouter
);


app.use(
    "/api/products",
    productsRouter
);


app.use(
    "/api/carts",
    cartsRouter
);



// Socket.io
io.on("connection", (socket)=>{

    console.log("Cliente conectado");


    socket.on("nuevoProducto", async(producto)=>{


        await manager.addProduct(producto);


        const productos = await manager.getProducts();


        io.emit(
            "actualizarProductos",
            productos
        );

    });



    socket.on("eliminarProducto", async(id)=>{


        await manager.deleteProduct(id);


        const productos = await manager.getProducts();


        io.emit(
            "actualizarProductos",
            productos
        );


    });


});



// Puerto
const PORT = process.env.PORT || 8080;


// DNS Mongo Atlas
dns.setServers([
    "8.8.8.8",
    "8.8.4.4"
]);


console.log(
    "DNS:",
    dns.getServers()
);



// Mongo + servidor

connectDB()
.then(()=>{


    server.listen(
        PORT,
        ()=>{
            console.log(
                `Servidor iniciado en el puerto ${PORT}`
            );
        }
    );


})
.catch((error)=>{


    console.error(
        "Error conectando MongoDB:",
        error.message
    );


});