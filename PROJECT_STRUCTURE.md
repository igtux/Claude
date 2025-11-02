# Project Structure

Complete directory and file structure for the GCP Management Platform.

```
gcp-subscription-management/
│
├── README.md                          # Main project documentation
├── package.json                       # Root package.json (monorepo)
├── docker-compose.yml                 # Docker Compose configuration
├── .gitignore                         # Git ignore rules
├── PROJECT_STRUCTURE.md               # This file
│
├── backend/                           # Backend Node.js API
│   ├── package.json                   # Backend dependencies
│   ├── tsconfig.json                  # TypeScript configuration
│   ├── .env.example                   # Environment variables template
│   │
│   ├── src/                           # Source code
│   │   ├── app.ts                     # Main application entry point
│   │   │
│   │   ├── config/                    # Configuration files
│   │   │   ├── database.ts            # Database connection (Sequelize)
│   │   │   ├── redis.ts               # Redis client setup
│   │   │   └── websocket.ts           # WebSocket server setup
│   │   │
│   │   ├── controllers/               # Request handlers
│   │   │   ├── authController.ts      # Authentication controller
│   │   │   ├── subscriptionController.ts
│   │   │   ├── vmController.ts
│   │   │   ├── postgresController.ts
│   │   │   └── dockerController.ts
│   │   │
│   │   ├── services/                  # Business logic layer
│   │   │   ├── authService.ts
│   │   │   ├── gcpService.ts          # GCP API integration
│   │   │   ├── vmService.ts           # VM management
│   │   │   ├── postgresService.ts     # PostgreSQL monitoring
│   │   │   └── dockerService.ts       # Docker operations
│   │   │
│   │   ├── models/                    # Database models (Sequelize)
│   │   │   ├── User.ts
│   │   │   ├── Subscription.ts
│   │   │   ├── VM.ts
│   │   │   ├── VMMetrics.ts
│   │   │   ├── PGCluster.ts
│   │   │   ├── PGReplica.ts
│   │   │   ├── Container.ts
│   │   │   └── SyncJob.ts
│   │   │
│   │   ├── routes/                    # API route definitions
│   │   │   ├── index.ts               # Main router
│   │   │   ├── authRoutes.ts          # Auth endpoints
│   │   │   ├── subscriptionRoutes.ts  # Subscription endpoints
│   │   │   ├── vmRoutes.ts            # VM endpoints
│   │   │   ├── postgresRoutes.ts      # PostgreSQL endpoints
│   │   │   └── dockerRoutes.ts        # Docker endpoints
│   │   │
│   │   ├── middleware/                # Express middleware
│   │   │   ├── auth.ts                # JWT authentication
│   │   │   ├── errorHandler.ts        # Error handling
│   │   │   ├── logger.ts              # Request logging
│   │   │   └── rateLimiter.ts         # Rate limiting
│   │   │
│   │   ├── utils/                     # Utility functions
│   │   │   ├── logger.ts              # Winston logger setup
│   │   │   └── validators.ts          # Input validation
│   │   │
│   │   └── types/                     # TypeScript type definitions
│   │       ├── express.d.ts
│   │       └── index.ts
│   │
│   └── tests/                         # Backend tests
│       ├── unit/
│       ├── integration/
│       └── e2e/
│
├── frontend/                          # Frontend React application
│   ├── package.json                   # Frontend dependencies
│   ├── tsconfig.json                  # TypeScript configuration
│   ├── tsconfig.node.json             # Node TypeScript config
│   ├── vite.config.ts                 # Vite build configuration
│   ├── .env.example                   # Environment variables template
│   │
│   ├── public/                        # Static assets
│   │   └── index.html                 # HTML template
│   │
│   └── src/                           # Source code
│       ├── main.tsx                   # Application entry point
│       ├── App.tsx                    # Main App component
│       ├── index.css                  # Global styles
│       │
│       ├── components/                # Reusable components
│       │   ├── Layout.tsx             # Main layout with sidebar
│       │   ├── common/                # Generic components
│       │   │   ├── Button.tsx
│       │   │   ├── Card.tsx
│       │   │   └── Table.tsx
│       │   └── features/              # Feature-specific components
│       │       ├── VMCard.tsx
│       │       ├── MetricsChart.tsx
│       │       └── StatusBadge.tsx
│       │
│       ├── pages/                     # Page components
│       │   ├── Dashboard.tsx          # Dashboard overview
│       │   ├── Login.tsx              # Login page
│       │   ├── Subscriptions.tsx      # GCP subscriptions
│       │   ├── VirtualMachines.tsx    # VM management
│       │   ├── PostgreSQL.tsx         # PostgreSQL monitoring
│       │   └── Docker.tsx             # Docker sync management
│       │
│       ├── services/                  # API client services
│       │   ├── api/
│       │   │   ├── client.ts          # Axios instance
│       │   │   ├── auth.ts            # Auth API calls
│       │   │   ├── subscriptions.ts
│       │   │   ├── vms.ts
│       │   │   ├── postgres.ts
│       │   │   └── docker.ts
│       │   └── websocket.ts           # WebSocket client
│       │
│       ├── store/                     # State management (Zustand)
│       │   ├── authStore.ts           # Authentication state
│       │   ├── uiStore.ts             # UI state
│       │   └── index.ts
│       │
│       ├── hooks/                     # Custom React hooks
│       │   ├── useAuth.ts             # Authentication hook
│       │   ├── useVMs.ts              # VM data hook
│       │   ├── useSubscriptions.ts
│       │   └── useWebSocket.ts        # WebSocket hook
│       │
│       ├── types/                     # TypeScript types
│       │   ├── api.ts                 # API response types
│       │   ├── models.ts              # Data models
│       │   └── index.ts
│       │
│       └── utils/                     # Utility functions
│           ├── formatters.ts          # Data formatting
│           ├── validators.ts          # Form validation
│           └── constants.ts           # App constants
│
├── database/                          # Database files
│   ├── migrations/                    # SQL migration files
│   │   └── 001_initial_schema.sql     # Initial database schema
│   │
│   └── seeds/                         # Seed data
│       └── dev_data.sql
│
├── docker/                            # Docker configurations
│   ├── backend.Dockerfile             # Backend Docker image
│   ├── frontend.Dockerfile            # Frontend Docker image
│   ├── postgres.Dockerfile            # Custom PostgreSQL image
│   └── nginx.conf                     # Nginx configuration
│
├── infrastructure/                    # Infrastructure as Code
│   └── gcp/                           # Google Cloud Platform
│       ├── terraform-main.tf          # Main Terraform config
│       ├── terraform-variables.tf     # Terraform variables
│       ├── cloud-run-backend.yaml     # Cloud Run backend config
│       └── cloud-run-frontend.yaml    # Cloud Run frontend config
│
├── docs/                              # Documentation
│   ├── API.md                         # API documentation
│   ├── ARCHITECTURE.md                # Architecture overview
│   └── DEVELOPMENT.md                 # Development guide
│
└── scripts/                           # Utility scripts
    ├── setup-local.sh                 # Local environment setup
    ├── deploy.sh                      # Deployment script
    └── test.sh                        # Test runner script
```

## File Count Summary

- **Backend TypeScript files**: 25+ files
- **Frontend TypeScript files**: 30+ files
- **Configuration files**: 15+ files
- **Documentation files**: 4 files
- **SQL migrations**: 1+ files
- **Docker files**: 4 files
- **Infrastructure files**: 4 files
- **Scripts**: 3 files

## Key Technologies by Directory

### Backend (`/backend`)
- Express.js - Web framework
- Sequelize - ORM
- TypeScript - Type safety
- Winston - Logging
- JWT - Authentication
- Redis - Caching
- WebSocket - Real-time updates

### Frontend (`/frontend`)
- React 18 - UI framework
- Vite - Build tool
- Material-UI - Component library
- TanStack Query - Data fetching
- Zustand - State management
- React Router - Routing
- Axios - HTTP client

### Infrastructure (`/infrastructure`)
- Terraform - IaC
- Google Cloud Run - Serverless
- Cloud SQL - Database
- Cloud Memorystore - Redis
- GCR - Container registry

## Next Steps

After project structure is initialized:

1. **Install dependencies**: `npm run install:all`
2. **Set up environment**: `./scripts/setup-local.sh`
3. **Start development**: `npm run dev`
4. **View application**: http://localhost:3000

See README.md for complete setup instructions.
