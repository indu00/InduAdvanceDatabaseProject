-- Trigger to auto-cancel unpaid bookings after 7 days
CREATE TRIGGER trg_AutoCancelBooking
ON MealBookings
AFTER INSERT
AS
BEGIN
    UPDATE MealBookings
    SET PaymentState = 'Cancelled'
    WHERE DATEDIFF(DAY, BookingDate, GETDATE()) > 7
      AND PaymentState = 'Pending';
END;
