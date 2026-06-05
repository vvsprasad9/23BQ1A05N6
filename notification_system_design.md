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
