const { Router } = require("express");
const ProductManager = require("../managers/ProductManager");
const CartManager = require("../managers/CartManager");

const router = Router();

const productManager = new ProductManager();
const cartManager = new CartManager();



// Vista productos con paginación
// GET /products?page=1&limit=6
router.get("/products", async (req, res) => {

    try {

        const {
            page = 1,
            limit = 6
        } = req.query;


        const products = await productManager.getProducts({

            page,

            limit

        });



        res.render("index", {

            products: products.payload,

            totalPages: products.totalPages,

            page: products.page,

            prevPage: products.prevPage,

            nextPage: products.nextPage,

            hasNextPage: products.hasNextPage,

            hasPrevPage: products.hasPrevPage

        });



    } catch(error) {


        console.log(error);


        res.status(500).send(
            "Error cargando productos"
        );


    }

});





// Vista carrito
// GET /carts/:cid
router.get("/carts/:cid", async (req,res)=>{


    try {


        const cart = await cartManager.getCartById(
            req.params.cid
        );



        if(!cart){

            return res.status(404).send(
                "Carrito no encontrado"
            );

        }



        res.render("cart", {

            cart

        });



    } catch(error){


        console.log(error);


        res.status(500).send(
            "Error cargando carrito"
        );


    }


});




module.exports = router;