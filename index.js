/**
* index.js
* This is your main app entry point
*/

// Set up express, bodyparser and EJS
const express = require('express');
const session = require('express-session'); //setting up user session 
const bcrypt = require('bcrypt');
const app = express();
const port = 8000;
var bodyParser = require("body-parser");
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs'); // set the app to use ejs for rendering
app.use(express.static(__dirname + '/public')); // set location of static files

// Set up SQLite
// Items in the global namespace are accessible throught out the node application
const sqlite3 = require('sqlite3').verbose();
global.db = new sqlite3.Database('./database.db',function(err){
    if(err){
        console.error(err);
        process.exit(1); // bail out we can't connect to the DB
    } 
    else {
        console.log("Database connected");
        global.db.run("PRAGMA foreign_keys=ON"); // tell SQLite to pay attention to foreign key constraints
    }
});

//login functionality
app.use(session({ //using session key to sign user requests
    secret: 'my-secret-key', // my secure secret key for demonstration purpose.
    resave: false,
    saveUninitialized: false
}));

// Handle requests to the login page 
const loginRoute = require('./routes/login');
app.use('/login', loginRoute);

// Handle requests to the home page 
const homeRoutes = require('./routes/home');
app.use('/', homeRoutes);

// Add all the route handlers in usersRoutes to the app under the path /users
const usersRoutes = require('./routes/users');
app.use('/users', usersRoutes);

// routing the events pages/route
const eventsRoutes = require('./routes/events');
app.use('/events', eventsRoutes);

// routing the dashboard
const dashboardRoutes = require('./routes/dashboard');
app.use('/dashboard', dashboardRoutes);

// routing the bookings route
const bookingRoutes = require('./routes/bookings');
app.use('/bookings', bookingRoutes);

// Make the web application listen for HTTP requests
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})

