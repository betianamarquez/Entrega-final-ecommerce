const Cart = require("../models/Cart");

class CartManager {


    // Crear carrito
    async createCart() {

        try {

            const cart = await Cart.create({
                products: []
            });

            return cart;

        } catch (error) {

            console.log(error);
            return null;

        }

    }



    // Obtener carrito con productos completos
    async getCartById(id) {

        try {

            return await Cart.findById(id)
                .populate("products.product");

        } catch (error) {

            console.log(error);
            return null;

        }

    }



    // Agregar producto al carrito
    async addProductToCart(cartId, productId) {

        try {

            const cart = await Cart.findById(cartId);


            if (!cart) {
                return null;
            }


            const productExist = cart.products.find(
                item => item.product.toString() === productId
            );


            if (productExist) {

                productExist.quantity++;

            } else {

                cart.products.push({
                    product: productId,
                    quantity: 1
                });

            }


            await cart.save();


            return await Cart.findById(cartId)
                .populate("products.product");


        } catch(error) {

            console.log(error);
            return null;

        }

    }




    // DELETE /api/carts/:cid/products/:pid
    async deleteProductFromCart(cartId, productId) {

        try {

            const cart = await Cart.findById(cartId);


            if (!cart) {
                return null;
            }


            cart.products = cart.products.filter(
                item => item.product.toString() !== productId
            );


            await cart.save();


            return await Cart.findById(cartId)
                .populate("products.product");


        } catch(error) {

            console.log(error);
            return null;

        }

    }




    // PUT /api/carts/:cid
    // Actualizar todos los productos del carrito
    async updateCart(cartId, products) {

        try {

            const cart = await Cart.findById(cartId);


            if (!cart) {
                return null;
            }


            if (!Array.isArray(products)) {

                return null;

            }


            cart.products = products;


            await cart.save();


            return await Cart.findById(cartId)
                .populate("products.product");


        } catch(error) {

            console.log(error);
            return null;

        }

    }




    // PUT /api/carts/:cid/products/:pid
    // Cambiar cantidad de un producto
    async updateQuantity(cartId, productId, quantity) {

        try {

            const cart = await Cart.findById(cartId);


            if (!cart) {
                return null;
            }


            const product = cart.products.find(
                item => item.product.toString() === productId
            );


            if (!product) {
                return null;
            }


            product.quantity = Number(quantity);


            await cart.save();


            return await Cart.findById(cartId)
                .populate("products.product");


        } catch(error) {

            console.log(error);
            return null;

        }

    }




    // DELETE /api/carts/:cid
    // Vaciar carrito completo
    async clearCart(cartId) {

        try {

            const cart = await Cart.findById(cartId);


            if (!cart) {
                return null;
            }


            cart.products = [];


            await cart.save();


            return cart;


        } catch(error) {

            console.log(error);
            return null;

        }

    }


}


module.exports = CartManager;