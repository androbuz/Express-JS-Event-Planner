const express = require("express");
const router = express.Router();

/**
 * @desc Display all the users
 */
router.get("/", (req, res, next) => {
    if (req.session.isLoggedIn){ //if the user is currently logged in
        const user = req.session.userId; //logged in user id    
        const query = "SELECT user_name FROM users where user_id = ?"; // Define the query to get the user
        const query2 = "SELECT * FROM events where user_id = ?";
        //find a user's booking by joining bookings and events tables
        const query3 = `WITH table1 AS (SELECT * FROM bookings b JOIN events e ON e.event_id = b.event_id)
        SELECT * FROM table1 where user_id = ? ORDER BY booking_date`;
    
        // Execute the query and render the page with the results
        global.db.all(query, user, 
            function (err, rows) {
                if (err) {
                    next(err); //send the error on to the error handler
                } else { //get the username 
                    const userName = rows[0].user_name;
                    // Execute the query and render the page with the results
                    global.db.all(query2, user, 
                        function (err, eventRows) {
                            if (err) {
                                next(err); //send the error on to the error handler
                            } else { //get the username 
                                // Execute the query and render the page with the results
                                global.db.all(query3, user, 
                                    function (err, bookingRows) {
                                        if (err) {
                                            next(err); //send the error on to the error handler
                                        } else { //get the username 
                                            const lastBooked = rows[0].booking_date;
                                            // send to the template the username and the events
                                            res.render("dashboard.ejs", {
                                                userName: userName, 
                                                events: eventRows,
                                                bookings: bookingRows,
                                                lastBooked: lastBooked}); 
                                        }
                                    }
                                );
                            }
                        }
                    );
                }
            }
        );
    }
    else{ //when there is no user logged in
        res.redirect("/login/"); //redirect to the login page
    }
});

// Export the router object so index.js can access it
module.exports = router;

