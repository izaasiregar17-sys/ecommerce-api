const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "ecommerce_db"
});


// GET ALL USERS
exports.getUsers = (req, res) => {

    const sql = "SELECT * FROM users";

    db.query(sql, (err, result) => {

        if(err) throw err;

        res.json(result);

    });

};


// GET USER BY ID
exports.getUserById = (req, res) => {

    const sql = "SELECT * FROM users WHERE id=?";

    db.query(sql, [req.params.id], (err, result) => {

        if(err) throw err;

        res.json(result);

    });

};


// CREATE USER
exports.createUser = (req, res) => {

    const {name, email, password} = req.body;

    const sql = `
        INSERT INTO users (name, email, password)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [name, email, password], (err, result) => {

        if(err) throw err;

        res.json({
            message: "User berhasil ditambahkan"
        });

    });

};


// UPDATE USER
exports.updateUser = (req, res) => {

    const {name, email, password} = req.body;

    const sql = `
        UPDATE users
        SET name=?, email=?, password=?
        WHERE id=?
    `;

    db.query(
        sql,
        [name, email, password, req.params.id],
        (err, result) => {

            if(err) throw err;

            res.json({
                message: "User berhasil diupdate"
            });

        }
    );

};


// DELETE USER
exports.deleteUser = (req, res) => {

    const sql = `
        DELETE FROM users
        WHERE id=?
    `;

    db.query(sql, [req.params.id], (err, result) => {

        if(err) throw err;

        res.json({
            message: "User berhasil dihapus"
        });

    });

};