use('OnlineOrderBooking_new');

// Insert  client feedbacks
db.ClientFeedbacks.insertMany([
  { ClientRefId: 1, BookingRefId: 1, FeedbackScore: 5, FeedbackNotes: "Excellent service", FeedbackDate: new Date() },
  { ClientRefId: 2, BookingRefId: 2, FeedbackScore: 4, FeedbackNotes: "Good food but slow delivery", FeedbackDate: new Date() },
  { ClientRefId: 3, BookingRefId: 3, FeedbackScore: 5, FeedbackNotes: "Loved the pizza", FeedbackDate: new Date() },
  { ClientRefId: 4, BookingRefId: 4, FeedbackScore: 3, FeedbackNotes: "Average experience", FeedbackDate: new Date() },
  { ClientRefId: 5, BookingRefId: 5, FeedbackScore: 5, FeedbackNotes: "Perfect!", FeedbackDate: new Date() },
  { ClientRefId: 6, BookingRefId: 6, FeedbackScore: 4, FeedbackNotes: "Good taste", FeedbackDate: new Date() },
  { ClientRefId: 7, BookingRefId: 7, FeedbackScore: 5, FeedbackNotes: "Highly recommend", FeedbackDate: new Date() },
  { ClientRefId: 8, BookingRefId: 8, FeedbackScore: 3, FeedbackNotes: "Delivery was late", FeedbackDate: new Date() },
  { ClientRefId: 9, BookingRefId: 9, FeedbackScore: 4, FeedbackNotes: "Nice food", FeedbackDate: new Date() },
  { ClientRefId: 10, BookingRefId: 10, FeedbackScore: 5, FeedbackNotes: "Excellent service and taste", FeedbackDate: new Date() }
]);

// Insert  booking progress
db.BookingProgress.insertMany([
  { BookingRefId: 1, ProgressUpdates: [{StatusLabel: "Placed", UpdateTime: new Date()}, {StatusLabel: "Delivered", UpdateTime: new Date()}] },
  { BookingRefId: 2, ProgressUpdates: [{StatusLabel: "Placed", UpdateTime: new Date()}, {StatusLabel: "Preparing", UpdateTime: new Date()}] },
  { BookingRefId: 3, ProgressUpdates: [{StatusLabel: "Placed", UpdateTime: new Date()}, {StatusLabel: "Out for Delivery", UpdateTime: new Date()}] },
  { BookingRefId: 4, ProgressUpdates: [{StatusLabel: "Placed", UpdateTime: new Date()}, {StatusLabel: "Delivered", UpdateTime: new Date()}] },
  { BookingRefId: 5, ProgressUpdates: [{StatusLabel: "Placed", UpdateTime: new Date()}, {StatusLabel: "Delivered", UpdateTime: new Date()}] },
  { BookingRefId: 6, ProgressUpdates: [{StatusLabel: "Placed", UpdateTime: new Date()}, {StatusLabel: "Preparing", UpdateTime: new Date()}] },
  { BookingRefId: 7, ProgressUpdates: [{StatusLabel: "Placed", UpdateTime: new Date()}, {StatusLabel: "Delivered", UpdateTime: new Date()}] },
  { BookingRefId: 8, ProgressUpdates: [{StatusLabel: "Placed", UpdateTime: new Date()}, {StatusLabel: "Out for Delivery", UpdateTime: new Date()}] },
  { BookingRefId: 9, ProgressUpdates: [{StatusLabel: "Placed", UpdateTime: new Date()}, {StatusLabel: "Delivered", UpdateTime: new Date()}] },
  { BookingRefId: 10, ProgressUpdates: [{StatusLabel: "Placed", UpdateTime: new Date()}, {StatusLabel: "Delivered", UpdateTime: new Date()}] }
]);
