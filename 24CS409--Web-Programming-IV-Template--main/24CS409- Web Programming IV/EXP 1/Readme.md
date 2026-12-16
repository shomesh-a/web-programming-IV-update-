EXPERIMENT 01

Title
Introduction to MERN Stack for Travel Management System

Aim
To introduce the MERN Stack technology and understand how MongoDB, Express.js, React.js, and Node.js are used to develop a Travel Management System. The system helps users search for travel destinations and view travel-related information.

Algorithm
1. Start the application development process.
2. Install Node.js and create a new project folder.
3. Set up the React.js frontend for the Travel Management System.
4. Create a backend server using Node.js and Express.js.
5. Connect MongoDB to store travel details such as destination name, location, hotel details, and travel cost.
6. Create a user-friendly interface to search for travel destinations.
7. Display the available travel information to users.
8. Test the application.
9. Stop the application.
    
Software Required
- MongoDB
- Node.js
- Express.js
- React.js
- Visual Studio Code
- Web Browser
  
Program
Step 1: Create the project folder
mkdir travel-management
cd travel-management


Step 2: Create the React frontend
npx create-react-app client


Step 3: Create the backend folder
mkdir server
cd server
npm init -y


Step 4: Install required packages
npm install express mongoose cors


Step 5: Create server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/travelDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Travel Schema
const Travel = mongoose.model("Travel", {
    destination: String,
    cost: Number,
    description: String
});

// Add Travel Destination
app.post("/add", async (req, res) => {
    const travel = new Travel(req.body);
    await travel.save();
    res.send("Travel Destination Added Successfully");
});

// Get Travel Destinations
app.get("/travels", async (req, res) => {
    const travels = await Travel.find();
    res.json(travels);
});

// Start Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});


Step 6: Run the backend
node server.js


Output
The following outputs can be captured as screenshots:
1. Successful MongoDB connection.
2. Backend server running on port 5000.
3. Travel destination details stored in MongoDB.
4. Travel destination details displayed through the API.
boringowl.io


Sample reference UI for the expected Travel Management System output.

Result
Thus, the introduction to MERN Stack for the Travel Management System was successfully studied. The basic backend server was created using Node.js and Express.js, and MongoDB was used to store travel destination details.

Date of Submission
DD/MM/YYYY
