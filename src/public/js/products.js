let cartId = "6a67bc59aa33f5e323b6d51b";


async function agregarCarrito(productId){


    try {


        const response = await fetch(
            `/api/carts/${cartId}/product/${productId}`,
            {
                method:"POST"
            }
        );


        const data = await response.json();


        console.log(data);


        alert("Producto agregado al carrito");


    } catch(error){

        console.log(error);

    }

}