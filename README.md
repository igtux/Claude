# GCP Management Platform

A comprehensive web interface for managing Google Cloud Platform subscriptions, VM rentals, PostgreSQL replication, and Docker container synchronization.

## Features

### GCP Subscriptions Management
- List and manage all GCP subscriptions
- Track billing and costs per subscription
- Monitor resource quotas and usage
- Set budget alerts and notifications
- Subscription lifecycle management

### VM Rental Tracking
- VM inventory management with advanced filtering
- Real-time VM status monitoring
- Resource utilization metrics (CPU, memory, disk, network)
- Cost tracking per VM
- VM lifecycle operations (start, stop, restart, resize)
- Automated VM provisioning

### PostgreSQL Replication Monitoring
- Replication topology visualization
- Master-replica health monitoring
- Replication lag tracking
- Failover management
- Performance metrics and analytics
- Backup and restore operations

### Docker Container Synchronization
- Container registry management
- Image version tracking
- Container deployment status across environments
- Automated sync scheduling
- Rollback capabilities
- Container logs and metrics

## Technology Stack

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL 15
- **Cache**: Redis
- **APIs**: Google Cloud SDK, Docker SDK
- **WebSocket**: ws for real-time updates

### Frontend
- **Framework**: React 18 with TypeScript
- **UI Library**: Material-UI (MUI)
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Routing**: React Router v6
- **Build Tool**: Vite
- **Charts**: Recharts

### Infrastructure
- **Deployment**: Google Cloud Run / GKE
- **Database**: Cloud SQL (PostgreSQL)
- **Cache**: Cloud Memorystore (Redis)
- **Container Registry**: Google Container Registry (GCR)
- **IaC**: Terraform

## Project Structure

```
.
├── backend/                 # Backend API
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── controllers/    # Request handlers
│   │   ├── services/       # Business logic
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Express middleware
│   │   ├── utils/          # Utility functions
│   │   └── types/          # TypeScript types
│   └── tests/              # Backend tests
├── frontend/               # Frontend React app
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── store/          # State management
│   │   ├── hooks/          # Custom hooks
│   │   ├── types/          # TypeScript types
│   │   └── utils/          # Utility functions
│   └── public/             # Static assets
├── database/               # Database files
│   ├── migrations/         # SQL migrations
│   └── seeds/              # Seed data
├── docker/                 # Docker configurations
│   ├── backend.Dockerfile
│   ├── frontend.Dockerfile
│   └── nginx.conf
├── infrastructure/         # Infrastructure as Code
│   └── gcp/               # GCP Terraform configs
├── docs/                   # Documentation
└── scripts/                # Utility scripts
```

## Getting Started

### Prerequisites

- Node.js 18+
- Docker and Docker Compose
- PostgreSQL 15 (for local development without Docker)
- Redis (for local development without Docker)
- Google Cloud SDK (for GCP deployment)

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gcp-subscription-management
   ```

2. **Run the setup script**
   ```bash
   chmod +x scripts/setup-local.sh
   ./scripts/setup-local.sh
   ```

   This script will:
   - Create `.env` files from examples
   - Install all dependencies
   - Start PostgreSQL and Redis in Docker
   - Run database migrations

3. **Configure environment variables**

   Edit `backend/.env` and `frontend/.env` with your configuration:
   - Database credentials
   - GCP credentials
   - API keys
   - JWT secrets

4. **Start development servers**

   Option 1: Using npm scripts
   ```bash
   npm run dev          # Start both backend and frontend
   # OR
   npm run dev:backend  # Start backend only (port 3001)
   npm run dev:frontend # Start frontend only (port 3000)
   ```

   Option 2: Using Docker Compose
   ```bash
   docker-compose up
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - API Health: http://localhost:3001/health

### Database Setup

The initial schema is automatically created when running `setup-local.sh`.

To manually run migrations:
```bash
docker-compose exec postgres psql -U admin -d gcp_management < database/migrations/001_initial_schema.sql
```

## API Documentation

### Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

### Main Endpoints

#### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/refresh` - Refresh token

#### GCP Subscriptions
- `GET /api/subscriptions` - List all subscriptions
- `GET /api/subscriptions/:id` - Get subscription details
- `POST /api/subscriptions` - Create subscription
- `PUT /api/subscriptions/:id` - Update subscription
- `DELETE /api/subscriptions/:id` - Delete subscription
- `GET /api/subscriptions/:id/billing` - Get billing info

#### Virtual Machines
- `GET /api/vms` - List all VMs
- `GET /api/vms/:id` - Get VM details
- `POST /api/vms` - Create VM
- `PUT /api/vms/:id` - Update VM
- `DELETE /api/vms/:id` - Delete VM
- `POST /api/vms/:id/start` - Start VM
- `POST /api/vms/:id/stop` - Stop VM
- `POST /api/vms/:id/restart` - Restart VM
- `GET /api/vms/:id/metrics` - Get VM metrics

#### PostgreSQL
- `GET /api/postgres/clusters` - List all clusters
- `GET /api/postgres/clusters/:id` - Get cluster details
- `POST /api/postgres/clusters` - Register cluster
- `GET /api/postgres/clusters/:id/replicas` - Get replicas
- `GET /api/postgres/clusters/:id/replication-status` - Get status
- `GET /api/postgres/clusters/:id/metrics` - Get metrics
- `POST /api/postgres/clusters/:id/failover` - Trigger failover

#### Docker
- `GET /api/docker/containers` - List all containers
- `GET /api/docker/containers/:id` - Get container details
- `POST /api/docker/containers` - Register container
- `GET /api/docker/registries` - List registries
- `POST /api/docker/registries` - Add registry
- `POST /api/docker/sync` - Trigger sync
- `GET /api/docker/sync/jobs` - Get sync jobs
- `GET /api/docker/containers/:id/logs` - Get logs

## Testing

```bash
# Run all tests
npm test

# Run backend tests
npm run test:backend

# Run frontend tests
npm run test:frontend

# Or use the script
./scripts/test.sh
```

## Deployment

### Deploy to Google Cloud Platform

1. **Set up GCP credentials**
   ```bash
   gcloud auth login
   gcloud config set project YOUR_PROJECT_ID
   ```

2. **Initialize Terraform**
   ```bash
   cd infrastructure/gcp
   terraform init
   terraform plan
   terraform apply
   ```

3. **Deploy the application**
   ```bash
   export GCP_PROJECT_ID=your-project-id
   ./scripts/deploy.sh
   ```

### Environment Variables for Production

Make sure to set these in Google Cloud Secret Manager:
- `DATABASE_URL` - PostgreSQL connection string
- `REDIS_URL` - Redis connection string
- `JWT_SECRET` - JWT signing secret
- `GCP_PROJECT_ID` - Your GCP project ID
- `GCP_SERVICE_ACCOUNT_KEY_PATH` - Path to service account key

## Monitoring

The platform includes:
- Real-time WebSocket updates
- Health check endpoints
- Structured logging with Winston
- Metrics collection
- Error tracking

## Security

- JWT-based authentication
- Rate limiting
- CORS protection
- SQL injection prevention (Sequelize ORM)
- Input validation with Joi
- Encrypted credentials storage
- HTTPS enforcement in production

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.
