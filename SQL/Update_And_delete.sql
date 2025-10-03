-- Update booking status
UPDATE MealBookings
SET PaymentState = 'Completed'
WHERE BookingId = 2;

-- Delete a client 
DELETE FROM AppClients
WHERE ClientId = 1;