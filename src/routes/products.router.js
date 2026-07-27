const { Router } = require("express");
const ProductManager = require("../managers/ProductManager");

const router = Router();

const manager = new ProductManager();


// Obtener productos con filtros, paginación y ordenamiento
router.get("/", async (req, res) => {

    try {

        const {
            limit = 10,
            page = 1,
            sort,
            query
        } = req.query;


        const result = await manager.getProducts({

            limit,
            page,
            sort,
            query

        });


        res.json(result);


    } catch (error) {

        console.log(error);

        res.status(500).json({

            status: "error",

            message: error.message

        });

    }

});




// Obtener producto por ID
router.get("/:pid", async (req, res) => {


    const product = await manager.getProductById(
        req.params.pid
    );


    if (!product) {

        return res.status(404).json({

            error: "Producto no encontrado"

        });

    }


    res.json(product);


});




// Crear producto
router.post("/", async (req, res) => {


    const result = await manager.addProduct(
        req.body
    );


    const io = req.app.get("io");


    const products = await manager.getProducts();


    io.emit(
        "actualizarProductos",
        products
    );


    res.status(201).json(result);


});




// Actualizar producto
router.put("/:pid", async (req, res) => {


    const result = await manager.updateProduct(

        req.params.pid,

        req.body

    );


    if (!result) {

        return res.status(404).json({

            error: "Producto no encontrado"

        });

    }


    res.json(result);


});




// Eliminar producto
router.delete("/:pid", async (req, res) => {


    const result = await manager.deleteProduct(
        req.params.pid
    );


    const io = req.app.get("io");


    const products = await manager.getProducts();


    io.emit(
        "actualizarProductos",
        products
    );


    res.json({

        message:"Producto eliminado"

    });


});


module.exports = router;