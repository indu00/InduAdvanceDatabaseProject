use OnlineOrderBooking

CREATE TABLE AppClients (
    ClientId INT IDENTITY(1,1) PRIMARY KEY,
    FullName NVARCHAR(120) NOT NULL,
    ContactEmail NVARCHAR(150) UNIQUE NOT NULL,
    ContactNumber NVARCHAR(15),
    RegisteredOn DATETIME DEFAULT GETDATE()
);

CREATE TABLE MealBookings (
    BookingId INT IDENTITY(1,1) PRIMARY KEY,
    ClientId INT NOT NULL FOREIGN KEY REFERENCES AppClients(ClientId),
    BookingTotal DECIMAL(10,2) NOT NULL,
    BookingDate DATETIME DEFAULT GETDATE(),
    PaymentState NVARCHAR(20) DEFAULT 'Pending'
);
