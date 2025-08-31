const express = require("express");
const router = express.Router();

/**
 * @desc Displays a page with a form for changing number of tickets booked
 */
router.get("/modify/:bookingId", (req, res, next) => {
    if (req.session.isLoggedIn){ //if the user is currently logged in
        //first get the event name
        const query = "SELECT * FROM bookings WHERE booking_id = ? ";
        const bookingId = req.params.bookingId; //extracting the parameter

        global.db.all(query, bookingId, function (err, rows){
            if (err){
                next(err);
            }
            else{ 
                //update booking and then redirect to the dashboard
                const eventId = rows[0].event_id;
                const queryParameters = [
                    eventId,
                    bookingId
                ]
                const query2 = `SELECT * FROM bookings 
                                WHERE event_id = ? AND booking_id = ? `;
                global.db.all(query2, queryParameters, function (err, rows){
                    if (err){
                        next(err);
                    }else{ //redirect to the dashboard
                        const event = rows[0].event_id;
                        const tickets = rows[0].tickets_booked;

                        //running query 3 to ge the event name
                        const query3 = `SELECT * FROM events 
                                        WHERE event_id = ?`;
                        global.db.all(query3, event, function (err, rows){
                            if (err){
                                next(err);
                            }else{ //render the page
                                const event_name = rows[0].event_name;
                                res.render("change-booking.ejs", {event_name: event_name, 
                                                                tickets: tickets,
                                                                id: bookingId,
                                                                event: rows});
                            }
                        });
                    }
                });
            }
        });
    }
    else{
        res.redirect("/login");
    }
});

/**
 * @desc Modify tickets booked for an event
 */
router.post("/modify/:bookingId", (req, res, next) => {
    if (req.session.isLoggedIn){ //if the user is currently logged in
        //first get the event name
        const query = "UPDATE bookings SET tickets_booked = ? WHERE booking_id = ? ";
        const bookingId = req.params.bookingId; //extracting the parameter
        const tickets = req.body.tickets; //extracting the parameter
        const queryParameters = [
            tickets,
            bookingId
        ]

        global.db.run(query, queryParameters, function (err, rows){
            if (err){
                next(err);
            }else{ 
                res.redirect("/dashboard");
            }
        });
    }
    else{
        res.redirect("/login");
    }
});

/**
 * @desc Unbooks a previously booked event
 */
router.get("/remove/:bookingId", (req, res, next) => {
    if (req.session.isLoggedIn){ //if the user is currently logged in
        const userId = req.session.userId; //extracting the parameter
        const bookingId = req.params.bookingId; //extracting the parameter
        //query and query parameters
        const query = "DELETE FROM bookings WHERE booking_id = ?";
        global.db.run(query, bookingId, function (err, rows){
            if (err){
                next(err);
            }else{
                res.redirect("/dashboard"); //redirect to daashboard when successful
            }
        });
    }
    else{
        res.redirect("/login"); //redirect to login page
    }
});

/**
 * @desc Add a booking and brings to the dashboard
 */
router.post("/add/:eventId", (req, res, next) => {
    if (req.session.isLoggedIn){ //if the user is currently logged in
        const eventId = req.params.eventId; //extracting the parameter
        const query = "INSERT INTO bookings (user_id, event_id, tickets_booked) VALUES (?, ?, ?)";
        const queryParameters = [
            req.session.userId,
            eventId,
            req.body.tickets_booked //the number of tickets booked/sold
        ];
        global.db.run(query, queryParameters, function (err, rows){
            if (err){
                next(err);
            }else{
                res.redirect("/dashboard"); //redirect to daashboard when successful
            }
        });
    }
    else{
        res.redirect("/login"); //redirect to login page
    }
});

// Export the router object so index.js can access it
module.exports = router;
