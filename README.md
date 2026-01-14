# Movie Finder API

A node.js server API that allows  users to connect to mongoDB, using the official MongoDB Node.js driver. The application verifies if the connection is successful by responding with a JSON message when visiting the root route (/).

the port and the creditential are handeled using dotenv file..



## Project Setup
 

```bash
# clone the repositry in local machine

git clone https://github.com/hasnasalah/database-connection-lab
# Install dependencies:

npm install express mongodb dotenv


# Create a .env file and add your MongoDB connection string:

MONGO_URI="your_connection_string_here"
# start the server
node server.js
```
## Reflection Questions
1. **Why is it important to whitelist IP addresses in a real-world production environment?**

Whitelisting IP addresses helps protect the database from unauthorized access by allowing only trusted networks or servers to connect. Allowing connections from anywhere (0.0.0.0/0)  may increases the risk of attacks like  data breaches, and unauthorized access to sensitive information.
2. **What is the purpose of the dotenv package? What other methods could be used in production?**

The dotenv package is used to load environment variables from a .env file into the application so sensitive data like database credentials are not hardcoded.

 3. **If your application failed to connect, what are the first steps to debug the issue?**

The first steps would include:

 * Verifying the MongoDB connection string is correct.

* Checking that the .env file is properly loaded.

* Confirming the database user has the correct permissions.

* Ensuring network access settings in MongoDB Atlas allow the connection.

* Reviewing error messages in the terminal for more details.

