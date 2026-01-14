require('dotenv').config();
const express=require("express");
const app=express();
app.use(express.json());
app.use(express.urlencoded());
const PORT=process.env.PORT||3001;
const uri = process.env.URI;
 
const { MongoClient } = require('mongodb');

 
const client = new MongoClient(uri);
 
async function run() {
  try {
    await client.connect();
    await client.db("admin").command({ ping: 1 });
    app.get(("/"),(req,res)=>{
      res.json({message: "Successfully connected to the database!"})
    });
    console.log("Connected successfully to MongoDB!");
  } 
  catch(error){
     res.status(500).json({ message: "Failed to connect to the database." });
  }
  finally {
    await client.close();
  }
}
 
run().catch(console.dir);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

