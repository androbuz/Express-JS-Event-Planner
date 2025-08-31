const express = require("express");
const router = express.Router();

/**
 * @desc Displays the login page with a form for writing user details
 */
router.get("/", (req, res) => {
    if (req.session.isLoggedIn){ //if logged, ask if they want to log out or signup
        const user = req.session.userId;
        const query = "SELECT * FROM users where user_id = ?"; // Define the query to get the user

        // Execute the query and render the page with the results
        global.db.all(query, user,
            function (err, rows) {
                if (err) {
                    next(err); //send the error on to the error handler
                } 
                else if (!rows) {
                    res.status(404).send("Event not found!");
                }
                else { //get the username
                    const username = rows[0].user_name;
                    res.render("logged.ejs", {username: username});
                }
            }); 
    }
    else{//show the login page
        res.render("login.ejs");
    }
});

/**
 * @desc Log out the user by clearing the session variables
 */
router.post("/out", (req, res) => {
    //log the user out
        req.session.isLoggedIn = false; //change the user session
        res.redirect("/login");
});


/**
 * @desc login the user using user protected sessions
 */

// Execute the query and render the page with the results
function getUserByEmail(email){
    console.log(email);
    return new Promise((resolve, reject) =>{
        const query = "SELECT * FROM users where user_email = ?";
        global.db.get(query, email, (err, row) =>{
            if (err){
                reject(err);
            }
            else {
                resolve(row);
            }
        });
    });
}

const bcrypt = require('bcrypt');
// Login route
router.post('/', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await getUserByEmail(email);

        if (!user) {
            return res.status(401).send('Invalid email or password.');
        }

        console.log(user.password);
        console.log(password);
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (isValidPassword) {
            return res.status(401).send('Invalid email or password.');
        }

        // Set session data upon successful login
        req.session.isLoggedIn = true;
        req.session.userId = user.user_id;

        res.redirect('./dashboard'); // Redirect to protected dashboard
    } catch (err) {
        console.error(err);
        res.status(500).send('Internal Server Error');
    }
});

// Export the router object so index.js can access it
module.exports = router;
