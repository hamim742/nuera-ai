const { MongoClient, ServerApiVersion } = require("mongodb");
const uri =
  "mongodb+srv://Hamim_42:Hamim742@cluster0.bls3tyg.mongodb.net/Neura-AI-DB?retryWrites=true&w=majority&appName=Cluster0";
console.log(uri)
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri);
const db = client.db("Neura-AI-DB");
const connect = async () => {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
};

module.exports = { db, connect };
