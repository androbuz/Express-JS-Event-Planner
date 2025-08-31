const express = require("express");
const router = express.Router();

/**
 * @desc Display all the events
 */
router.get("/", (req, res, next) => {
    // Define the query
    query = "SELECT * FROM events"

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
 * @desc Displays a page with a form for creating an event
 */
router.get("/add", (req, res) => {
    res.render("add-event.ejs");
});

//using multer to upload
const multer = require('multer');
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './public/images'); // Uploads will be stored in this directory
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`); // Rename file to prevent conflicts
    }
});
const upload = multer({storage: storage});

/**
 * @desc Add a new event to the database based on data from the submitted form
 */
router.post("/add", upload.single('eventPic'), (req, res, next) => {
    if (req.session.isLoggedIn){ //if the user is currently logged in
        // Define the query
        const query = "INSERT INTO events (event_name, event_description, location, price, total_tickets, event_date, user_id, pic_name) VALUES( ?,?,?,?,?,?,?,? );"
        
        // Define the query parameters
        const queryParameters = [
            req.body.event_name,
            req.body.event_description,
            req.body.location,
            req.body.price,
            req.body.total_tickets,
            req.body.event_date,
            req.session.userId, //logged in user id
            req.file.filename // Use the uploaded file's filename as pic_name
        ];
        
        // Execute the query and send a confirmation message
        global.db.run(query, queryParameters,
            function (err) {
                if (err) {
                    next(err); // Send the error on to the error handler
                } else {
                    res.send(`New data inserted @ id ${this.lastID}!`);
                    next();
                }
            }
        );
    }
    else {
        return res.status(403).send('You have to be logged in to add an event.');
    }
});

/**
 * @desc Delete some events by a (logged in) user who created them
 */
router.get("/delete/:eventId", (req, res, next) => {

    if (!req.session.isLoggedIn) { // Check if user is logged in
        return res.status(401).send('You must be logged in to delete events.');
    }
    const query = "SELECT * FROM events WHERE event_id = ? AND user_id = ?";

    // Define the query parameters
    const eventId = req.params.eventId;
    const userId = req.session.userId;

    // Execute the query to check ownership
    global.db.get(query, [eventId, userId],
        function (err, row) {
            if (err) {
                next(err); // Send the error on to the error handler
            } 
            else if (!row) {
                return res.status(403).send('You do not have permission to delete this event.');
            } 
            else {
                // If user owns the event
                const deleteQuery = "DELETE FROM events WHERE event_id = ?"
                global.db.run(deleteQuery, eventId,
                    function (err) {
                        if (err) {
                            next(err); // Send the error on to the error handler
                        } else {
                            //bring back to dashboard
                            res.redirect("/dashboard");
                        }
                    }
                );
            }
        }
    );
});

/**
 * @desc Displays a page with details of a particular event
 */
router.get("/:eventId", (req, res, next) => {
    const eventId = req.params.eventId; //extracting the event id parameter
    const query = "SELECT * FROM events where event_id = ?"; // Define the query to get the user
    const query2 = "SELECT * FROM users where user_id = ?"; // Define the query to get the user

    // Execute the query and render the page with the results
    global.db.all(query, eventId,
        function (err, rows) {
            if (err) {
                next(err); //send the error on to the error handler
            } 
            else if (!rows) {
                res.status(404).send("Event not found!");
            }
            else { //get the username 
                //query the user who created the event
                global.db.all(query2, rows[0].user_id, function(err, user){
                    if (err){
                        next(err);
                    }
                    else{
                        const creator = user[0].user_name;
                        // const eventDescription = rows[0].event_description;
                        res.render("event_profile.ejs", {events: rows, creator: creator});
                    }
                })
            }
        }
    );
});

/**
 * @desc Displays a page with a form for changing an event
 */
router.get("/change/:eventId", (req, res, err) => {
    if (req.session.isLoggedIn){ //if the user is currently logged in
        const eventId = req.params.eventId; //extracting the parameter
        const query = "SELECT * FROM events WHERE event_id = ?";
        global.db.all(query, eventId, function (err, rows){
            if (err){
                next(err);
            }else{
                res.render("change-event.ejs", {events: rows});
            }
        });
    }
});

/**
 * @desc Displays a page with a form for changing an event
 */
router.post("/change/:eventId", (req, res, err) => {
    if (req.session.isLoggedIn){ //if the user is currently logged in
        const eventId = req.params.eventId; //extracting the parameter
        const query = "UPDATE event set ( ? ) = ";
        global.db.run(query, eventId, function (err, rows){
            if (err){
                next(err);
            }else{
                res.send("event changed successfully");
            }
        });
    }
});

// Export the router object so index.js can access it
module.exports = router;

