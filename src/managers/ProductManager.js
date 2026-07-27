const Product = require("../models/Product");


class ProductManager {


    async getProducts(options = {}) {

        try {

            const {
                limit = 10,
                page = 1,
                sort,
                query
            } = options;


            let filter = {};


            // Buscar por categoría o disponibilidad
            if (query) {

                if (query === "true" || query === "false") {

                    filter.status = query === "true";

                } else {

                    filter.category = query;

                }

            }



            let sortOption = {};

            if (sort === "asc") {

                sortOption.price = 1;
            }


            if (sort === "desc") {

                sortOption.price = -1;
            }



            const result = await Product.paginate(
                filter,
                {
                    limit: Number(limit),
                    page: Number(page),
                    sort: sortOption,
                    lean: true
                }
            );



            return {

                status: "success",

                payload: result.docs,

                totalPages: result.totalPages,

                prevPage: result.prevPage,

                nextPage: result.nextPage,

                page: result.page,

                hasPrevPage: result.hasPrevPage,

                hasNextPage: result.hasNextPage,


                prevLink: result.hasPrevPage
                    ? `/api/products?page=${result.prevPage}&limit=${limit}`
                    : null,


                nextLink: result.hasNextPage
                    ? `/api/products?page=${result.nextPage}&limit=${limit}`
                    : null

            };


        } catch(error) {

            console.log("ERROR PRODUCT MANAGER:");
            console.log(error);


            return {

                status:"error",

                message:error.message,

                payload:[]

            };

        }

    }



    async getProductById(id){

        try {

            return await Product.findById(id).lean();

        } catch(error){

            console.log(error);

            return null;

        }

    }



    async addProduct(product){

        try {

            return await Product.create(product);

        } catch(error){

            console.log(error);

            return null;

        }

    }



    async updateProduct(id, data){

        try {

            return await Product.findByIdAndUpdate(
                id,
                data,
                {
                    new:true
                }
            );

        } catch(error){

            console.log(error);

            return null;

        }

    }



    async deleteProduct(id){

        try {

            await Product.findByIdAndDelete(id);

            return true;

        } catch(error){

            console.log(error);

            return false;

        }

    }


}


module.exports = ProductManager;