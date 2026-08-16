const express= require("express");
const app= express();
const bodyParser = require("body-parser");
const cors = require("cors");
const mysql= require("mysql2");

// Create database connection pool
let db;
try {
    db = mysql.createPool({
        host: "localhost",
        user: "root",
        password: "Shawon@1122",
        database: "Crud_Operation"
    });

    db.on('error', (err) => {
        console.warn('Database error:', err.code || err.message);
    });
} catch (err) {
    console.error('Failed to create database pool:', err.message);
}

app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({extended: true}));

// Middleware to handle missing database
const dbMiddleware = (req, res, next) => {
    if (!db) {
        return res.status(503).json({ error: 'Database connection unavailable' });
    }
    next();
};

app.get("/api/get", dbMiddleware, (req,res)=>{
    const sqlGet= "SELECT * FROM contact_db";
    db.query(sqlGet,(error, result)=>{
        if(error){
            console.log(error);
            res.send([]);
        }else{
            res.send(result || []);
        }
    });
});

app.post("/api/post", dbMiddleware, (req,res)=>{
    const sqlInsert= "INSERT INTO contact_db (name, email, contact) values(?,?,?)";
    db.query(sqlInsert, [req.body.name, req.body.email, req.body.contact], (error, result) =>{
        if(error){
            console.log(error);
            res.send({error});
        }else{
            const sqlGet = "SELECT * From contact_db";
            db.query(sqlGet, (error,result)=>{
                if(error){
                    console.log(error);
                    res.send({error});
                }else{
                    res.send(result || []);
                }
            });
        }
    });
});

app.delete("/api/remove/:id", dbMiddleware, (req,res)=>{
    const {id}= req.params;
    const sqlRemove="DELETE FROM contact_db where id=?";
    db.query(sqlRemove, id,(error, result)=>{
        if(error){
            console.log(error);
            res.send({error});
        }else{
            res.send(result);
        }
    });
});

app.get("/api/get/:id", dbMiddleware, (req,res)=>{
    const {id}= req.params;
    const sqlGet= "SELECT * FROM contact_db where id=?";
    db.query(sqlGet, id,(error, result)=>{
        if(error){
            console.log(error);
            res.send({error});
        }else{
            res.send(result || []);
        }
    });
});

app.put("/api/update/:id", dbMiddleware, (req,res)=>{
    const {id}= req.params;
    const {name, email, contact}= req.body;
    const sqlUpdate= "UPDATE contact_db SET name=?, email=?, contact=? where id =?";
    db.query(sqlUpdate, [name, email, contact, id],(error, result)=>{
        if(error){
            console.log(error);
            res.send({error});
        }else{
            res.send(result);
        }
    });
});

// Health check endpoint
app.get("/", (req, res)=>{
    res.send("Server is running successfully!");
});

// Global error handler
process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
});

const server = app.listen(5002, ()=>{
    console.log("server is running on port 5002")
});

// Prevent server from exiting
process.on('exit', () => {
    console.log('Server is exiting');
});