const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "ecommerce_db"
});


// GET ALL PRODUCTS
exports.getProducts = (req, res) => {

    const sql = "SELECT * FROM products";

    db.query(sql, (err, result) => {

        if(err) throw err;

        res.json(result);

    });

};


// GET PRODUCT BY ID
exports.getProductById = (req, res) => {

    const sql = "SELECT * FROM products WHERE id=?";

    db.query(sql, [req.params.id], (err, result) => {

        if(err) throw err;

        res.json(result);

    });

};


// CREATE PRODUCT
exports.createProduct = (req, res) => {

    const {name, price, description} = req.body;

    const sql = `
        INSERT INTO products (name, price, description)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [name, price, description], (err, result) => {

        if(err) throw err;

        res.json({
            message: "Product berhasil ditambahkan"
        });

    });

};


// UPDATE PRODUCT
exports.updateProduct = (req, res) => {

    const {name, price, description} = req.body;

    const sql = `
        UPDATE products
        SET name=?, price=?, description=?
        WHERE id=?
    `;

    db.query(
        sql,
        [name, price, description, req.params.id],
        (err, result) => {

            if(err) throw err;

            res.json({
                message: "Product berhasil diupdate"
            });

        }
    );

};


// DELETE PRODUCT
exports.deleteProduct = (req, res) => {

    const sql = `
        DELETE FROM products
        WHERE id=?
    `;

    db.query(sql, [req.params.id], (err, result) => {

        if(err) throw err;

        res.json({
            message: "Product berhasil dihapus"
        });

    });

};