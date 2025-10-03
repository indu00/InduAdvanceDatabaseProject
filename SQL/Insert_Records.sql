use OnlineOrderBooking

INSERT INTO AppClients (FullName, ContactEmail, ContactNumber)
VALUES
('Amanpreet Singh', 'aman.singh01@email.com', '9876543210'),
('Simran Kaur', 'simran.kaur02@email.com', '9876501234'),
('Rohit Sharma', 'rohit.sharma03@email.com', '9812345678'),
('Priya Mehta', 'priya.mehta04@email.com', '9823456789'),
('Arjun Verma', 'arjun.verma05@email.com', '9834567890'),
('Neha Bansal', 'neha.bansal06@email.com', '9845678901'),
('Karan Gill', 'karan.gill07@email.com', '9856789012'),
('Meena Joshi', 'meena.joshi08@email.com', '9867890123'),
('Harpreet Singh', 'harpreet.singh09@email.com', '9878901234'),
('Ananya Gupta', 'ananya.gupta10@email.com', '9889012345');



-- Insert sample bookings (10 records)
INSERT INTO MealBookings (ClientId, BookingTotal, PaymentState)
VALUES
(1, 450.00, 'Completed'),
(2, 799.99, 'Pending'),
(3, 1200.50, 'Completed'),
(4, 650.00, 'Cancelled'),
(5, 999.99, 'Completed'),
(6, 340.75, 'Pending'),
(7, 560.25, 'Completed'),
(8, 1300.00, 'Completed'),
(9, 720.60, 'Pending'),
(10, 1500.00, 'Completed');
