const express = require('express');
const app = express();
require('dotenv').config();
const cors = require("cors");

const router = require('../backend/routes/recipe');
const DBConnect = require('./config/DBConnect');



// Connect DB
DBConnect();
//  Enable CORS
app.use(cors());

// Middleware (MUST be before routes)
app.use(express.json());

// Routes
app.use('/recipe', router);
app.use("/",require("./routes/user"))
app.use("/recipe",require("./routes/recipe"))

// Default route
// app.get('/', (req, res) => {
//     res.send('this is default route');
// });

// Port
// const port = process.env.PORT || 4000;
// console.log("PORT:", process.env.PORT);


// Server
app.listen(3000, () => {
    console.log(`app is listening on 3000`);
});
