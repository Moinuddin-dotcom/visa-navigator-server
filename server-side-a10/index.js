const express = require('express');
const cors = require('cors');
const app = express();
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const port = process.env.PORT || 8000;

// Middleware
app.use(express.json())
app.use(cors())

// VISA-NAVIGATOR
// g55Sln9FRX7AYsYo


const uri = "mongodb+srv://VISA-NAVIGATOR:g55Sln9FRX7AYsYo@cluster0.afwrd.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        // Connect the client to the server	(optional starting in v4.7)
        await client.connect();
        const addVisaCreator = client.db("visaDB").collection("visa")

        app.get("/visa/:id", async (req, res) => {
            const id = req.params.id
            const querry = { _id: new ObjectId(id) }
            const result = await addVisaCreator.findOne(querry)
            res.send(result)
        })

        app.post("/visa", async (req, res) => {
            const newVisaCreator = req.body
            const result = await addVisaCreator.insertOne(newVisaCreator)
            res.send(result);
        })

        app.get("/visa", async (req, res) => {
            // const { limited } = req.query
            // const query = {}
            // const result = addVisaCreator.find(query)
            // if (limited) {
            //     result.limit(parseInt(limited))
            // }
            // const visa = await result.toArray()
            // res.send(visa);
            const visa = await addVisaCreator.find().toArray()
            res.send(visa);
        })




        // Send a ping to confirm a successful connection
        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();
    }
}
run().catch(console.dir);



app.get("/", (req, res) => {
    res.send("Server running...");
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})