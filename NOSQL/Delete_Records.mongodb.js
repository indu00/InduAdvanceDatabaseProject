//Delete a specific client feedback


use('OnlineOrderBooking_new');

// Delete feedback of BookingRefId 4
db.ClientFeedbacks.deleteOne({ BookingRefId: 4 });

// Delete all feedbacks with score less than 3
db.ClientFeedbacks.deleteMany({ FeedbackScore: { $lt: 3 } });



//Delete booking progress


use('OnlineOrderBooking_new');

// Delete BookingProgress for BookingRefId 5
db.BookingProgress.deleteOne({ BookingRefId: 5 });

// Delete all bookings with no progress updates
db.BookingProgress.deleteMany({ ProgressUpdates: { $size: 0 } });
