# Notification Service - Stage 1

## Overview

The Notification Service is designed to send and manage notifications for students. It helps users receive important updates such as placement announcements, interview schedules, exam notifications, and other system-generated alerts.

## Core Features

1. Create Notification
2. Get Notifications
3. Mark Notification as Read
4. Mark All Notifications as Read
5. Delete Notification
6. Get Unread Count

## API Endpoints

### Get Notifications

GET /api/notifications?studentId=1042&page=1&limit=20

### Mark Notification as Read

PATCH /api/notifications/{notificationId}/read

### Mark All Notifications as Read

PATCH /api/notifications/read-all?studentId=1042

### Delete Notification

DELETE /api/notifications/{notificationId}

### Get Unread Count

GET /api/notifications/unread-count?studentId=1042

## Security

All APIs are protected using JWT authentication.

# Stage 2 - Database Design

## Database Choice

PostgreSQL is selected because it provides ACID compliance, strong consistency, efficient indexing, and reliable transaction support.

## Database Schema

The system contains two main tables:

- Students Table
- Notifications Table

The Notifications table stores notification details such as notification ID, student ID, type, title, message, read status, and creation timestamp.

## Optimization Techniques

### Indexing

Indexes are created on student_id, is_read, and created_at to improve query performance.

### Pagination

Notifications are fetched using pagination to reduce database load and improve response time.

### Partitioning

Large notification tables can be partitioned by month or year for better scalability.

### Archiving

Old notifications can be moved to archive tables to keep active data small and queries efficient.

## Sample Operations

- Retrieve notifications for a student.
- Retrieve unread notifications.
- Mark a notification as read.
- Sort notifications by creation time.

## Conclusion

The database design ensures efficient storage, fast retrieval, scalability, and reliable management of notification data as the system grows.
