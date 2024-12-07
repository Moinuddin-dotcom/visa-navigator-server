const express = require('express');
const cors = require('cors');
require('dotenv').config()
const app = express();
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const port = process.env.PORT || 8000;

// Middleware
app.use(express.json())
app.use(cors())

console.log(process.env.DB_USER)
console.log(process.env.DB_PASS)



const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.afwrd.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`
console.log(uri)

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        await client.connect();
        const addVisaCreator = client.db("visaDB").collection("visa")
        const addApplication = client.db("visaDB").collection("application")
        const addUsers = client.db("visaDB").collection("users")


        // backend for users database
        app.post("/users", async (req, res) => {
            const newUsers = req.body
            const result = await addUsers.insertOne(newUsers)
            res.send(result);
        })

        app.get("/users", async (req, res) => {
            const users = addUsers.find()
            const result = await users.toArray()
            res.send(result);
        })



        // backend for application database
        app.post("/application", async (req, res) => {
            const newApplication = req.body
            const result = await addApplication.insertOne(newApplication)
            res.send(result);
        })

        app.get("/application", async (req, res) => {
            const application = addApplication.find()
            const result = await application.toArray()
            res.send(result);
        })


        app.delete("/application/:id", async (req, res) => {
            const id = req.params.id
            const querry = { _id: new ObjectId(id) }
            const result = await addApplication.deleteOne(querry)
            res.send(result)
        })


        // backend for visa database
        app.get("/visa/:id", async (req, res) => {
            const id = req.params.id
            const querry = { _id: new ObjectId(id) }
            const result = await addVisaCreator.findOne(querry)
            res.send(result)
        })

        app.put("/visa/:id", async (req, res) => {
            const id = req.params.id
            const filter = { _id: new ObjectId(id) }
            const options = { upsert: true };
            const updateVisa = req.body
            const newVisas = {
                $set: {
                    countryImage: updateVisa.countryImage,
                    countryName: updateVisa.countryName,
                    visaType: updateVisa.visaType,
                    processingTime: updateVisa.processingTime,
                    documents: updateVisa.documents,
                    description: updateVisa.description,
                    ageRestriction: updateVisa.ageRestriction,
                    fee: updateVisa.fee,
                    validity: updateVisa.validity,
                    applicationMethod: updateVisa.applicationMethod,

                },
            }
            const result = await addVisaCreator.updateOne(filter, newVisas, options)
            res.send(result)

        })



        app.post("/visa", async (req, res) => {
            const newVisaCreator = { ...req.body, addedBy: req.body.email }
            const result = await addVisaCreator.insertOne(newVisaCreator)
            res.send(result);
        })

        app.get("/visa", async (req, res) => {
            const email = req.query.email;
            if (email) {
                const visas = await addVisaCreator.find({ addedBy: email }).toArray();
                res.send(visas);

            } else {
                const limit = parseInt(req.query.limit) || 0
                const cursor = addVisaCreator.find({});
                const visa = await cursor.limit(limit).toArray()
                res.send(visa);
            }
        })

        app.delete("/visa/:id", async (req, res) => {
            const id = req.params.id
            const querry = { _id: new ObjectId(id) }
            const result = await addVisaCreator.deleteOne(querry)
            res.send(result)
        })







        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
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