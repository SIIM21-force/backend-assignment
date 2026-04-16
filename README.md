# Task Management Backend Structure

A full-stack implementation representing a secure Task Management system. 

## Features
- **Strict Role Boundaries**: Features JWT authentication locking users to only accessing and operating on their *own* entities.
- **RESTful Spring Boot Backend**: Core operations designed natively via JPA Hibernate schemas, automatically generating table schema.
- **Modern Next.js Architecture**: Elegantly scaffolds a vanilla CSS task dashboard natively bound to the decoupled backend without any heavyweight request engines (no Axios!).
- **API Documentation**: The backend features fully integrated OpenAPI specifications via Swagger UI.

## Local Setup

### 1. Database Setup
1. Ensure you have PostgreSQL 10+ installed and running.
2. Log into your command line (or PGAdmin) server:
   ```sql
   CREATE DATABASE <user_defined_db_name>;
   ```
   *(No further script is required. Hibernate strictly oversees mapping generation).*

### 2. Backend Orchestration
1. Open up a terminal into `./backend`
2. Run standard Maven compilation and execution:
   ```bash
   mvn clean spring-boot:run
   ```
3. The server will boot perfectly via port `8081`.

### 3. Frontend Invocation
1. Open a new terminal instance to `./frontend`
2. Install standard Node modules:
   ```bash
   npm install
   ```
3. Mount the frontend client:
   ```bash
   npm run dev
   ```
4. Access the aesthetic visual UI at `http://localhost:3000`.

---

## Architectural Note on Scalability
To gracefully scale this application for elevated user traffic, my first structural upgrade would target **Horizontal Scaling & Caching**. 

Placing a Load Balancer (like NGINX/AWS ELB) ahead of multiple containerized (Dockerized) stateless instances of this Spring Boot application would diffuse connection surges efficiently. Because session state strictly utilizes stateless JWTs, load orchestration is trivial. Additionally, deploying an in-memory cache such as **Redis** securely buffering the `getAllTasksForUser(Long userId)` method would instantly drop excessive PostgreSQL connection overhead, preventing Hikari pool exhaustion during peak dashboard loads.
