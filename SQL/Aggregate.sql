-- Get total spent per client
SELECT c.FullName, SUM(b.BookingTotal) AS TotalSpent
FROM AppClients c
INNER JOIN MealBookings b ON c.ClientId = b.ClientId
GROUP BY c.FullName;

-- Get number of bookings per status
SELECT PaymentState, COUNT(*) AS CountBookings
FROM MealBookings
GROUP BY PaymentState;