const { MongoClient } = require("mongodb");
const dotenv = require("dotenv");
dotenv.config();

const client = new MongoClient(process.env.MONGO_URI);
let db;

async function connectDB() {
  try {
    await client.connect();
    db = client.db(); 
    console.log("Conectado a MongoDB");
  } catch (err) {
    console.error(err);
  }
}

function getDB() {
  if (!db) throw new Error("Debe conectar primero a la base de datos");
  return db;
}

module.exports = { connectDB, getDB };
