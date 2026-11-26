# Real Estate Management Platform

A full-stack real estate management platform built with **Django REST Framework** and **React**.

The platform provides a public-facing real estate website together with a protected administration system for managing properties, users, requests, website content, and operational settings.

---

## Overview

This project is designed to provide a complete workflow for a real estate business:

- Showcase available properties to visitors.
- Allow clients to search for properties.
- Receive property search requests.
- Receive property selling requests.
- Manage properties and property images.
- Manage users and roles.
- Invite users to the administration system.
- Manage website landing-page content.
- Manage incoming requests through an administration dashboard.
- Provide a structured REST API between the frontend and backend.

---

## Features

### Public Website

- Responsive landing page.
- About section.
- Available properties.
- Property details.
- Property search form.
- Property selling form.
- Property image galleries.
- Configurable website content.
- Configurable branding and colors.
- Contact and social-media information.

### Property Management

- Create properties.
- Edit property information.
- View property details.
- Manage property images.
- Property types:
  - Apartment
  - Villa
  - Land
  - Commercial
  - Other
- Property status:
  - Available
  - Sold
  - Hidden
- Governorate management.
- Area and asking-price management.

### Client Requests

The platform supports two main types of client requests.

#### Property Search Requests

Clients can submit:

- Personal information.
- Contact information.
- Current area.
- Desired governorate.
- Property type.
- Desired area.
- Budget.
- Required specifications.
- Additional notes.

#### Property Sale Requests

Clients can submit their information when requesting to sell a property.

Requests can be managed through the administration system with statuses such as:

- New
- Contacted
- Closed

Requests can also be assigned to specific users.

### Administration & Access Control

- Custom user model.
- Role-based access control.
- Configurable role permissions.
- User management.
- Invitation system.
- Invitation expiration.
- Protected administration routes.
- Authentication and password-reset flows.

### Website Management

Administrators can manage:

- Hero title and description.
- Hero call-to-action.
- Hero background image.
- About section.
- About image.
- Application section.
- Sell/search buttons.
- Logo.
- Primary and secondary colors.
- Footer information.
- WhatsApp contact.
- Social-media links.

---

## Technology Stack

### Backend

- Python 3.12+
- Django 6
- Django REST Framework
- PostgreSQL
- Simple JWT
- Django CORS Headers
- django-filter
- drf-spectacular
- Gunicorn
- WhiteNoise
- Pillow

### Frontend

- React 19
- Vite
- React Router
- React Icons
- ESLint

### Infrastructure

- Docker
- Docker Compose
- PostgreSQL
- Nginx

---

## Project Structure

```text
real-estate/
│
├── accounts/
├── dashboard/
├── landing/
├── properties/
├── request/
│
├── config/
│   ├── settings.py
│   ├── urls.py
│   ├── asgi.py
│   └── wsgi.py
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── nginx/
│   └── nginx.conf
│
├── Dockerfile
├── docker-compose.yml
├── entrypoint.sh
├── requirements.txt
├── .dockerignore
├── .gitignore
└── README.md
```

---

## API Structure

The backend exposes REST API endpoints grouped by application:

```text
/api/accounts/
/api/properties/
/api/requests/
/api/landing/
/api/dashboard/
```

The Django administration interface is available under:

```text
/admin/
```

---

## Authentication

The backend uses Django REST Framework authentication together with **Simple JWT**.

The frontend contains protected routes for administrative functionality, including:

- Dashboard
- Users
- Roles
- Invitations
- Properties
- Requests
- Landing-page settings

---

## Local Development

### Requirements

Make sure the following are installed:

- Docker
- Docker Compose
- Git

For frontend-only development, Node.js and npm are also required.

---

## Environment Variables

Create a `.env` file in the project root.

Example:

```env
DJANGO_SECRET_KEY=your-secret-key
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1

DB_NAME=real_estate
DB_USER=real_estate_user
DB_PASSWORD=your-password
DB_HOST=db
DB_PORT=5432

DJANGO_SECURE_SSL_REDIRECT=False
DJANGO_SESSION_COOKIE_SECURE=False
DJANGO_CSRF_COOKIE_SECURE=False

CORS_ALLOWED_ORIGINS=http://localhost:5173
CSRF_TRUSTED_ORIGINS=http://localhost:5173
```

Do not commit the `.env` file to version control.

---

## Running with Docker

Build the backend image:

```bash
docker compose build
```

Start the services:

```bash
docker compose up
```

The Django application runs on:

```text
http://localhost:8000
```

Django migrations and static-file collection are executed automatically by the container entrypoint before Gunicorn starts.

To stop the services:

```bash
docker compose down
```

To stop the services and remove the PostgreSQL volume:

```bash
docker compose down -v
```

> Removing the volume permanently deletes the local PostgreSQL data.

---

## Frontend Development

From the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Run ESLint:

```bash
npm run lint
```

---

## Production Architecture

The intended production setup uses Docker services with Nginx as the entry point:

```text
                    Browser
                       │
                       ▼
                 ┌──────────┐
                 │   Nginx  │
                 │   :80    │
                 └────┬─────┘
                      │
              ┌───────┴────────┐
              │                │
              ▼                ▼
        React Frontend     Django API
                              │
                              ▼
                         PostgreSQL
```

Nginx is responsible for serving the frontend and forwarding API requests to Django.

Django runs behind Gunicorn.

PostgreSQL provides persistent application data.

---

## Database

The application uses PostgreSQL in the Docker environment.

The main entities include:

```text
User
Role
Invitation

Property
PropertyImage
Governorate

PropertySaleRequest
PropertySearchRequest

LandingPageSettings
WebsiteServiceSettings
```

---

## Development Principles

The project follows a structured Django application architecture with separation between:

- Models
- Serializers
- Services
- Views
- URLs
- Validators
- Permissions

The frontend is organized into:

- Components
- Pages
- Context
- Services
- Translations
- Layouts

This structure is intended to keep business logic maintainable as the platform grows.

---

## Future Improvements

Possible future additions include:

- Advanced property filtering.
- More detailed dashboard analytics.
- Notifications.
- Additional user roles and permissions.
- Production object storage for uploaded media.
- Redis-based caching.
- Background task processing.
- Automated testing expansion.
- CI/CD.
- HTTPS and production reverse-proxy configuration.
- Cloud deployment.

---

## Project Status

**Development / Demo**

The project is currently being prepared for containerized local testing and eventual deployment.

---

## License

This project is currently intended as a private portfolio / client project.

No license has been granted for redistribution or commercial reuse unless explicitly authorized by the project owner.
