const { Router } = require("express");
const CartManager = require("../managers/CartManager");

const router = Router();

console.log("CARTS ROUTER CARGADO");

const manager = new CartManager();


// Crear carrito
// POST /api/carts
router.post("/", async (req, res) => {

    const cart = await manager.createCart();

    res.status(201).json(cart);

});



// Obtener carrito con populate
// GET /api/carts/:cid
router.get("/:cid", async (req, res) => {


    const cart = await manager.getCartById(
        req.params.cid
    );


    if (!cart) {

        return res.status(404).json({
            error:"Carrito no encontrado"
        });

    }


    res.json(cart);


});




// Agregar producto al carrito
// POST /api/carts/:cid/product/:pid
router.post("/:cid/product/:pid", async(req,res)=>{


    const cart = await manager.addProductToCart(

        req.params.cid,

        req.params.pid

    );


    if(!cart){

        return res.status(404).json({
            error:"Carrito no encontrado"
        });

    }


    res.json(cart);


});




// Actualizar cantidad producto
// PUT /api/carts/:cid/products/:pid
router.put("/:cid/products/:pid", async(req,res)=>{


    const { quantity } = req.body;


    if(quantity === undefined){

        return res.status(400).json({
            error:"Debe enviar quantity"
        });

    }



    const cart = await manager.updateQuantity(

        req.params.cid,

        req.params.pid,

        quantity

    );



    if(!cart){

        return res.status(404).json({
            error:"Producto no encontrado"
        });

    }


    res.json(cart);


});




// Actualizar todos los productos del carrito
// PUT /api/carts/:cid
router.put("/:cid", async(req,res)=>{


    const { products } = req.body;



    if(!Array.isArray(products)){

        return res.status(400).json({
            error:"Debe enviar un arreglo de productos"
        });

    }



    const cart = await manager.updateCart(

        req.params.cid,

        products

    );



    if(!cart){

        return res.status(404).json({
            error:"Carrito no encontrado"
        });

    }


    res.json(cart);


});




// Eliminar producto específico
// DELETE /api/carts/:cid/products/:pid
router.delete("/:cid/products/:pid", async(req,res)=>{


    const cart = await manager.deleteProduct(

        req.params.cid,

        req.params.pid

    );


    if(!cart){

        return res.status(404).json({
            error:"Producto no encontrado"
        });

    }


    res.json(cart);


});




// Vaciar carrito
// DELETE /api/carts/:cid
router.delete("/:cid", async(req,res)=>{


    const cart = await manager.clearCart(

        req.params.cid

    );


    if(!cart){

        return res.status(404).json({
            error:"Carrito no encontrado"
        });

    }


    res.json(cart);


});



module.exports = router;