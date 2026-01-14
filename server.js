require('dotenv').config();
const express=require("express");
const app=express();
app.use(express.json());
app.use(express.urlencoded());
const PORT=process.env.PORT||3001;
const uri = process.env.URI;
 
const { MongoClient } = require('mongodb');

 
const client = new MongoClient(uri);
   
    app.get(("/"),async(req,res)=>{
        try {
    await client.connect();
    await client.db("admin").command({ ping: 1 });
      res.json({message: "Successfully connected to the database!"});
        }
      catch(error){
     res.status(500).json({ message: "Failed to connect to the database." });
  }
  finally {
    await client.close();
  }
    });
  

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

