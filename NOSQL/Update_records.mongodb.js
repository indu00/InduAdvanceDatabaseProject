//Update a client feedback score

use('OnlineOrderBooking_new');

// Example: Update FeedbackScore of BookingRefId 2 to 5
db.ClientFeedbacks.updateOne(
  { BookingRefId: 2 },
  { $set: { FeedbackScore: 5, FeedbackNotes: "Updated feedback: Excellent now!" } }
);

// Update multiple records (e.g., all feedbacks with score 3 → increase to 4)
db.ClientFeedbacks.updateMany(
  { FeedbackScore: 3 },
  { $set: { FeedbackScore: 4, FeedbackNotes: "Improved rating after review" } }
);




//Update booking progress

use('OnlineOrderBooking_new');

// Example: Add a new status update to BookingRefId 3
db.BookingProgress.updateOne(
  { BookingRefId: 3 },
  { $push: { ProgressUpdates: { StatusLabel: "Delivered", UpdateTime: new Date() } } }
);

// Example: Update an existing status (change "Preparing" → "Ready for Pickup")
db.BookingProgress.updateOne(
  { BookingRefId: 2, "ProgressUpdates.StatusLabel": "Preparing" },
  { $set: { "ProgressUpdates.$.StatusLabel": "Ready for Pickup", "ProgressUpdates.$.UpdateTime": new Date() } }
);
