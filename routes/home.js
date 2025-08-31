const express = require("express");
const router = express.Router();

/**
 * @desc Display the gateway menu/view
 */
router.get("/", (req, res, next) => {
    res.render("home-view.ejs");
});

/**
 * @desc Display all the events
 */
router.get("/home", (req, res, next) => {
    // Define the query, to get the first event image
    query = "SELECT * FROM events ORDER BY price";

    // Execute the query and render the page with the results
    global.db.all(query, 
        function (err, rows) {
            if (err) {
                next(err); //send the error on to the error handler
            } else { //load the default event image if there are no events 
                const picName = rows.length > 0 ? rows[0].pic_name : "defaultevent.jpg";
                const mainEventTitle = rows[0].event_name; //title of the main event
                const id = rows[0].event_id; //event id
                res.render("home.ejs", {picName: picName, 
                                        events: rows, 
                                        title: mainEventTitle,
                                        id: id}); // render home page
            }
        }
    );
});

// Export the router object so index.js can access it
module.exports = router;
