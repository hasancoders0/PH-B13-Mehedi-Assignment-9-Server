const express = require("express");

const cors = require("cors");

require("dotenv").config();

const {
  MongoClient,
  ServerApiVersion,
} = require("mongodb");

const app = express();

const port = process.env.PORT || 5000;

// Middleware
app.use(cors());

app.use(express.json());

// MongoDB URI
const uri = `mongodb://${process.env.DB_USER}:${process.env.DB_PASS}@ac-zcpbux9-shard-00-00.jrkypkb.mongodb.net:27017,ac-zcpbux9-shard-00-01.jrkypkb.mongodb.net:27017,ac-zcpbux9-shard-00-02.jrkypkb.mongodb.net:27017/?ssl=true&replicaSet=atlas-tistpy-shard-0&authSource=admin&retryWrites=true&w=majority`;
// Create Mongo Client
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {

    // Connect MongoDB
    await client.connect();

    console.log(
      "MongoDB Connected Successfully"
    );

    // Root Route
    app.get("/", (req, res) => {
      res.send(
        "Tutor Booking System Server Running"
      );
    });

  } catch (error) {
    console.log(error);
  }
}

run();

// Server Listen
app.listen(port, () => {
  console.log(
    `Server running on port ${port}`
  );
});