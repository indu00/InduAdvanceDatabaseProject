*******Online Food Ordering – Hybrid Database System

**********Overview
Online Food Ordering is a hybrid database system that combines SQL Server for structured data and MongoDB for flexible/unstructured data. The system is powered by an ASP.NET Core Web API application layer, which coordinates operations across both databases, allowing seamless interaction between structured and unstructured data.

***********Features

SQL Server: Manages core structured data such as clients and bookings, supports CRUD operations, triggers, and aggregation queries.

MongoDB: Manages flexible data like client feedback, booking progress, and analytics. Allows dynamic document structure and aggregation queries.

ASP.NET Core Web API: Serves as the application layer to run the hybrid system. Handles requests, performs business logic, and ensures both SQL and MongoDB work together smoothly.

**********Installation & Setup

SQL Server: Execute SQL scripts to create tables, triggers, and sample data.

MongoDB: Run scripts to create database, collections, and insert sample data.

ASP.NET Core API: Configure connection strings and run the project. The API layer manages interactions with both databases.

Test endpoints via Postman or Swagger for bookings, feedback, and progress tracking.

************Key Advantages

Hybrid approach efficiently manages structured and unstructured data.

SQL Server ensures reliable core transactions.

MongoDB supports flexible and dynamic data.

ASP.NET Core Web API provides a single application layer to run the entire hybrid system.

*****************Future Enhancements

Add authentication and authorization.

Admin analytics and reporting.

Multi-restaurant support and menu management.

Real-time notifications for booking progress.