const express = require("express");
const router = express.Router();

/**
 * @desc Display all the users
 */
router.get("/", (req, res, next) => {
    // Define the query, to get the first event image
    query = "SELECT pic_name FROM events LIMIT 1"

    // Execute the query and render the page with the results
    global.db.all(query, 
        function (err, rows) {
            if (err) {
                next(err); //send the error on to the error handler
            } else {
                res.render("home.ejs"); // render home page
            }
        }
    );
});

/**
 * @desc Displays a page with a form for creating a user record
 */
router.get("/adduser", (req, res) => {
    res.render("add-user.ejs");
});

/**
 * @desc Add a new user to the database based on data from the submitted form
 */
router.post("/adduser", (req, res, next) => {
    // Define the query
    query = "INSERT INTO users (user_name, user_email, phone_number) VALUES( ?,?,? );"
    query_parameters = [req.body.user_name, req.body.user_email, req.body.phone_number]
    
    // Execute the query and send a confirmation message
    global.db.run(query, query_parameters,
        function (err) {
            if (err) {
                next(err); //send the error on to the error handler
            } else {
                res.send(`New data inserted @ id ${this.lastID}!`);
                next();
            }
        }
    );
});

// Export the router object so index.js can access it
module.exports = router;
