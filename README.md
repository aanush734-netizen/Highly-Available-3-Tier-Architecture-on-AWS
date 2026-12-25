# Three-Tier Web Application

A beginner-friendly three-tier architecture project for a Cloud Engineer / AWS portfolio.

## Architecture

```text
User / Browser
     |
     v
Frontend Tier (Nginx + HTML/CSS/JavaScript)
     |
     v
Application Tier (Node.js + Express REST API)
     |
     v
Database Tier (MySQL)
```

For local practice, Docker Compose runs all three tiers as separate services.
For an AWS deployment, use this mapping:

| Tier | Local project | AWS deployment option |
|---|---|---|
| Presentation | Nginx frontend container | Public Application Load Balancer + frontend EC2/ ECS, or S3 + CloudFront |
| Application | Node.js API container | Private EC2 instances / ECS tasks behind an internal target group |
| Database | MySQL container | Amazon RDS for MySQL in private subnets |

## Run locally

Requirements: Docker Desktop (or Docker Engine) and Docker Compose.

1. Clone this repository.
2. In the project root, run:

   ```bash
   docker compose up --build -d
   ```

3. Open the frontend: http://localhost:8080
4. Check the API: http://localhost:3000/api/health
5. Stop the project:

   ```bash
   docker compose down
   ```

To remove the local database volume as well (this deletes local database data):

```bash
docker compose down -v
```

## What to demonstrate

- Three separate tiers communicating over a Docker network.
- Frontend sends HTTP requests to the backend API.
- Backend reads and writes records in MySQL.
- Database is not published to the host in the Compose configuration.
- Health endpoint for basic application checking.

## Suggested AWS deployment design

1. Create a VPC across at least two Availability Zones.
2. Put the public Application Load Balancer in public subnets.
3. Put the application tier in private subnets; allow inbound traffic only from the load balancer.
4. Put Amazon RDS in isolated/private database subnets; allow MySQL (3306) only from the application security group.
5. Store credentials in AWS Secrets Manager or Systems Manager Parameter Store.
6. Add HTTPS using ACM, logs/metrics using CloudWatch, and backups for RDS.

Do not expose the database publicly. Do not commit real passwords, access keys, or `.env` files.

## Repository structure

```text
three-tier-architecture-project/
├── frontend/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── index.html
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
├── database/
│   └── init.sql
├── .env.example
├── .gitignore
└── docker-compose.yml
```

## Resume project description

**Three-Tier Web Application Deployment using Docker**

- Built a three-tier web application with a separate frontend, Node.js API, and MySQL database.
- Containerized each tier using Docker and orchestrated the services with Docker Compose.
- Configured service-to-service communication and persistent database storage.
- Documented an AWS deployment design using VPC, public/private subnets, load balancing, and Amazon RDS.

Only list AWS deployment as completed experience after you have actually deployed and tested it.
