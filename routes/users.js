/**
 * users.js
 * These are example routes for user management
 * This shows how to correctly structure your routes for the project
 * and the suggested pattern for retrieving data by executing queries
 *
 * NB. it's better NOT to use arrow functions for callbacks with the SQLite library
* 
 */

const express = require("express");
const router = express.Router();

/**
 * @desc Display all the users
 */
router.get("/listusers", (req, res, next) => {
    // Define the query
    query = "SELECT * FROM users"

    // Execute the query and render the page with the results
    global.db.all(query, 
        function (err, rows) {
            if (err) {
                next(err); //send the error on to the error handler
            } else {
                res.json(rows); // render page as simple json
            }
        }
    );
});

/**
 * @desc Displays a page with a form for creating a user record
 */
router.get("/new", (req, res) => {
    res.render("add-user.ejs");
});

/**
 * @desc Displays a page with a form for editing a user record
 */
router.get("/modify", (req, res) => {
    if (req.session.isLoggedIn){ //if a user is logged in, otherwise login
        const user = req.session.userId;
        const query = "SELECT * FROM users where user_id = ?"; // Define the query to get the user

        // Execute the query and render the page with the results
        global.db.all(query, user,
            function (err, rows) {
                if (err) {
                    next(err); //send the error on to the error handler
                } 
                else { //get the username
                const user = rows[0];
                    res.render("change-user.ejs", {user: user}); //send all usser details
                }
            }); 
    }
    else{//show the login page
        res.redirect("/login/"); //redirect to login page
    }

});

/**
 * @desc save the user details and redirect to login
 */
router.post("/new", (req, res, next) => {
    if (req.session.isLoggedIn){ //if a user is logged in, otherwise login
        const query = "UPDATE users SET user_name = ?, user_email = ?, phone_number = ?, password = ? WHERE user_id = ?";
        const queryParameters = [
            req.body.user_name,
            req.body.user_email,
            req.body.phone_number,
            req.body.password,
            req.session.userId //update the logged-in user
        ];
    
        global.db.run(query, queryParameters, function (err) {
            if (err) {
                next(err);
            } else {
                res.redirect("/dashboard"); // Redirect to dashboard when successful
            }
        });
    }
    else{//show the login page
        res.redirect("/login/"); //redirect to login page
    }
});

// Export the router object so index.js can access it
module.exports = router;
