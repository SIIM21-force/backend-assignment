# Laptop Store Backend

A REST API built with Spring Boot 2.x featuring JWT authentication and role-based access control.

## Features

- ✅ User registration & login with JWT authentication
- ✅ Password hashing using BCrypt
- ✅ Role-based access control (USER / ADMIN)
- ✅ Secure JWT token handling
- ✅ Input validation & error handling
- ✅ Swagger/OpenAPI documentation
- ✅ PostgreSQL database integration
- ✅ CORS enabled for frontend integration

## Prerequisites

- Java 11 or higher
- Maven 3.6+
- PostgreSQL 12+
- Git

## Setup Instructions

### 1. Database Setup

Create PostgreSQL database and users table:

```sql
CREATE DATABASE laptop_store;

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
```

### 2. Configure Database Connection

Update `src/main/resources/application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/laptop_store
    username: postgres
    password: your_password
```

### 3. Change JWT Secret (Important for Production)

Update `src/main/resources/application.yml`:

```yaml
jwt:
  secret: your-secure-secret-key-min-32-chars
  expiration: 86400000  # 24 hours
```

### 4. Build the Project

```bash
mvn clean install
```

### 5. Run the Application

```bash
mvn spring-boot:run
```

The API will be available at `http://localhost:8080/api`

## API Endpoints

### Authentication

**Register User**
```
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Login User**
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response**
```json
{
  "id": 1,
  "email": "user@example.com",
  "role": "USER",
  "token": "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9...",
  "message": "Authentication successful"
}
```

## Using the API

Include the JWT token in the `Authorization` header:

```
Authorization: Bearer <your_jwt_token>
```

## Swagger Documentation

View the API documentation at:

```
http://localhost:8080/api/swagger-ui.html
```

## Project Structure

```
backend/
├── src/main/java/com/laptopstore/
│   ├── config/              # Spring configurations
│   ├── controller/          # REST controllers
│   ├── service/             # Business logic
│   ├── repository/          # Data access layer
│   ├── model/               # JPA entities
│   ├── dto/                 # Request/Response objects
│   ├── security/            # JWT & Security classes
│   ├── exception/           # Custom exceptions & handlers
│   └── LaptopStoreApplication.java
├── src/main/resources/
│   ├── application.yml      # Spring configuration
├── pom.xml                  # Maven dependencies
└── README.md
```

## Security Features

- BCrypt password hashing
- JWT token-based authentication
- Role-based access control
- Input validation
- CORS configuration
- Secure headers

## Default Configuration

- **Server Port**: 8081
- **Context Path**: /api
- **JWT Expiration**: 24 hours
- **Database**: PostgreSQL (localhost:5432)

## Error Handling

The API returns standardized error responses:

```json
{
  "status": 400,
  "message": "Email already registered",
  "timestamp": "2024-04-14T10:30:00",
  "path": "/api/auth/register"
}
```

## Next Steps

- Build Task CRUD endpoints (optional)
- Implement refresh tokens
- Add role-based endpoint authorization
- Deploy to production
- Enable HTTPS

