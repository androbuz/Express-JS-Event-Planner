
-- This makes sure that foreign_key constraints are observed and that errors will be thrown for violations
PRAGMA foreign_keys=ON;

BEGIN TRANSACTION;

-- Create your tables with SQL commands here (watch out for slight syntactical differences with SQLite vs MySQL)

CREATE TABLE IF NOT EXISTS users (
    user_id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_name TEXT NOT NULL,
    user_email TEXT NOT NULL UNIQUE,
    phone_number TEXT,
    password TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS events (
    event_id INTEGER PRIMARY KEY AUTOINCREMENT,
    event_name TEXT NOT NULL,
    event_description TEXT NOT NULL,
    location TEXT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    total_tickets INT NOT NULL,
    sold_tickets INT DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    event_date DATETIME NOT NULL,
    user_id INT NOT NULL,
    pic_name TEXT, --image of the event
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);

CREATE TABLE IF NOT EXISTS bookings (
    booking_id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INT NOT NULL,
    event_id INT NOT NULL,
    tickets_booked INT NOT NULL,
    booking_date DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (event_id) REFERENCES events(event_id)
);

-- Insert default data (if necessary here)

-- Set up some users
INSERT INTO users (user_name, user_email, phone_number, password) VALUES
('Alice Johnson', 'alice.johnson@example.com', '1234567890', 'pass'),
('Bob Smith', 'bob.smith@example.com', '0987654321', 'pass'),
('Charlie Brown', 'charlie.brown@example.com', '1122334455', 'pass'),
('Diana Prince', 'diana.prince@example.com', '2233445566', 'pass'),
('Eve Davis', 'eve.davis@example.com', '3344556677', 'pass'); 

-- Set up some managers
INSERT INTO events (event_name, event_description, location, price, total_tickets, event_date, user_id, pic_name) 
VALUES
('Young MA Live Concert', 'Join us for an electrifying night with Young MA as she performs her hottest tracks live in Atlanta! Enjoy an evening of hip-hop and rap with friends and family.', 'Atlanta, GA', 50.00, 500, '2025-01-15T20:00', 1, 'event-1.jpg'),
('Pop Smoke Tribute Night', 'Celebrate the life and music of Pop Smoke with a special tribute night in Atlanta. Featuring guest performances and a DJ set playing his biggest hits.', 'Atlanta, GA', 30.00, 300, '2025-02-01T21:00', 2, 'event-2.jpg'),
('Kendrick Lamar: The Big Steppers Tour', 'Kendrick Lamar brings his critically acclaimed "The Big Steppers" tour to Los Angeles! Do not miss this opportunity to see one of the greatest rappers of our time perform live.', 'Los Angeles, CA', 75.00, 1000, '2025-03-01T19:00', 3, 'event-3.jpg'),
('Billie Eilish: Happier Than Ever Tour', 'Billie Eilish returns to New York City with her "Happier Than Ever" tour! Experience her unique sound and captivating stage presence live at Madison Square Garden.', 'New York City, NY', 60.00, 800, '2025-04-01T20:00', 4, 'event-2.jpg'),
('The Weeknd: After Hours Til Dawn Stadium Tour', 'The Weeknd brings his "After Hours Til Dawn Stadium Tour" to Chicago! Enjoy an unforgettable night of R&B and pop under the stars.', 'Chicago, IL', 80.00, 1200, '2025-05-01T21:00', 5, 'event-1.jpg');

-- Set up some booking
INSERT INTO bookings (user_id, event_id, tickets_booked) 
VALUES
(2, 1, 1);

COMMIT;

