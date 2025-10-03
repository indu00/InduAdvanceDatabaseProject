//Average feedback score per booking


use('OnlineOrderBooking_new');

db.ClientFeedbacks.aggregate([
  {
    $group: {
      _id: "$BookingRefId",
      averageFeedback: { $avg: "$FeedbackScore" },
      totalFeedbacks: { $sum: 1 }
    }
  },
  {
    $sort: { averageFeedback: -1 }
  }
]);



//Average feedback score per client
use('OnlineOrderBooking_new');

db.ClientFeedbacks.aggregate([
  {
    $group: {
      _id: "$ClientRefId",
      averageFeedback: { $avg: "$FeedbackScore" },
      totalFeedbacks: { $sum: 1 }
    }
  },
  {
    $sort: { averageFeedback: -1 }
  }
]);



//Count of bookings by status

use('OnlineOrderBooking_new');

db.BookingProgress.aggregate([
  { $unwind: "$ProgressUpdates" },
  {
    $group: {
      _id: "$ProgressUpdates.StatusLabel",
      totalBookings: { $sum: 1 }
    }
  },
  {
    $sort: { totalBookings: -1 }
  }
]);



//Latest status per booking

use('OnlineOrderBooking_new');

db.BookingProgress.aggregate([
  { $unwind: "$ProgressUpdates" },
  { $sort: { "ProgressUpdates.UpdateTime": -1 } },
  {
    $group: {
      _id: "$BookingRefId",
      latestStatus: { $first: "$ProgressUpdates.StatusLabel" },
      lastUpdateTime: { $first: "$ProgressUpdates.UpdateTime" }
    }
  },
  { $sort: { lastUpdateTime: -1 } }
]);



//Top-rated booking

use('OnlineOrderBooking_new');

db.ClientFeedbacks.aggregate([
  {
    $group: {
      _id: "$BookingRefId",
      averageFeedback: { $avg: "$FeedbackScore" },
      totalFeedbacks: { $sum: 1 }
    }
  },
  { $sort: { averageFeedback: -1 } },
  { $limit: 1 }
]);
