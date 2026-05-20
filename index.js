const express = require("express");

const cors = require("cors");

require("dotenv").config();

const {
  MongoClient,
  ServerApiVersion,
  ObjectId,
} = require("mongodb");

const app = express();

const port = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

// MongoDB URI
const uri = `mongodb://${process.env.DB_USER}:${process.env.DB_PASS}@ac-zcpbux9-shard-00-00.jrkypkb.mongodb.net:27017,ac-zcpbux9-shard-00-01.jrkypkb.mongodb.net:27017,ac-zcpbux9-shard-00-02.jrkypkb.mongodb.net:27017/?ssl=true&replicaSet=atlas-tistpy-shard-0&authSource=admin&retryWrites=true&w=majority`;

// Mongo Client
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

    // Collections
    const tutorsCollection = client
      .db("tutorBookingDB")
      .collection("tutors");

    const bookingsCollection = client
      .db("tutorBookingDB")
      .collection("bookings");

    // Root Route
    app.get("/", (req, res) => {
      res.send(
        "Tutor Booking System Server Running"
      );
    });

    // Add Tutor API
    app.post("/tutors", async (req, res) => {

      const tutorData = req.body;

      const result =
        await tutorsCollection.insertOne(
          tutorData
        );

      res.send(result);
    });

    // Get All Tutors
    app.get("/tutors", async (req, res) => {

      const result =
        await tutorsCollection.find().toArray();

      res.send(result);
    });

    // Get Single Tutor
    app.get("/tutors/:id", async (req, res) => {

      const id = req.params.id;

      const query = {
        _id: new ObjectId(id),
      };

      const result =
        await tutorsCollection.findOne(
          query
        );

      res.send(result);
    });

    // Create Booking
    app.post("/bookings", async (req, res) => {

      const bookingData = req.body;

      // Prevent Duplicate Booking
      const query = {
        tutorId: bookingData.tutorId,

        studentEmail:
          bookingData.studentEmail,
      };

      const alreadyBooked =
        await bookingsCollection.findOne(
          query
        );

      if (alreadyBooked) {

        return res.send({
          insertedId: null,

          message:
            "You already booked this tutor",
        });
      }

      const result =
        await bookingsCollection.insertOne(
          bookingData
        );

      res.send(result);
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