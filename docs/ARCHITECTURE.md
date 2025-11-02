# Architecture Documentation

## System Architecture

### High-Level Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        Users / Browsers                          │
└────────────────────────────┬────────────────────────────────────┘
                             │ HTTPS
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Frontend (React + MUI)                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │Dashboard │  │   VMs    │  │PostgreSQL│  │  Docker  │       │
│  │          │  │Management│  │   Mgmt   │  │   Sync   │       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
└────────────────────────────┬────────────────────────────────────┘
                             │ REST API / WebSocket
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                Backend API (Node.js + Express)                   │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐               │
│  │   Auth     │  │   Routes   │  │Middleware  │               │
│  │   Layer    │  │            │  │            │               │
│  └────────────┘  └────────────┘  └────────────┘               │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐               │
│  │Controllers │  │  Services  │  │   Models   │               │
│  └────────────┘  └────────────┘  └────────────┘               │
└────────────────────────────┬────────────────────────────────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│  PostgreSQL  │    │    Redis     │    │  External    │
│   Database   │    │    Cache     │    │    APIs      │
└──────────────┘    └──────────────┘    └──────────────┘
                                         │  GCP API    │
                                         │ Docker API  │
                                         │  PG Mgmt    │
                                         └─────────────┘
```

## Backend Architecture

### Layered Architecture

1. **Routes Layer** (`/routes`)
   - Defines API endpoints
   - Request validation
   - Route-level middleware

2. **Controller Layer** (`/controllers`)
   - Handles HTTP requests/responses
   - Input validation
   - Error handling
   - Response formatting

3. **Service Layer** (`/services`)
   - Business logic
   - Data processing
   - Integration with external APIs
   - Transaction management

4. **Model Layer** (`/models`)
   - Database schema definitions
   - Data validation
   - Relationships
   - Query methods

5. **Middleware Layer** (`/middleware`)
   - Authentication/Authorization
   - Rate limiting
   - Logging
   - Error handling
   - Request validation

### Key Components

#### GCP Service
- Manages GCP API interactions
- Subscription management
- VM operations (start, stop, restart)
- Billing data retrieval
- Resource quota monitoring

#### PostgreSQL Service
- Monitors replication status
- Tracks replication lag
- Manages failover operations
- Collects performance metrics
- Connection pool management

#### Docker Service
- Container registry integration
- Image synchronization
- Container deployment
- Log collection
- Health monitoring

#### WebSocket Service
- Real-time updates
- Connection management
- Event broadcasting
- Client state synchronization

## Frontend Architecture

### Component Structure

```
src/
├── components/          # Reusable UI components
│   ├── common/         # Generic components
│   ├── layout/         # Layout components
│   └── features/       # Feature-specific components
├── pages/              # Page-level components
├── services/           # API client services
├── store/              # State management
├── hooks/              # Custom React hooks
├── types/              # TypeScript definitions
└── utils/              # Utility functions
```

### State Management

- **TanStack Query**: Server state management
  - Caching
  - Automatic refetching
  - Optimistic updates
  - Request deduplication

- **Zustand**: Client state management
  - User preferences
  - UI state
  - Authentication state

### Data Flow

```
User Action
    ↓
Component
    ↓
Event Handler
    ↓
API Service (React Query)
    ↓
Backend API
    ↓
Service Layer
    ↓
Database/External API
    ↓
Response
    ↓
React Query Cache Update
    ↓
Component Re-render
```

## Database Schema

### Core Tables

1. **subscriptions** - GCP subscription information
2. **vms** - Virtual machine inventory
3. **vm_metrics** - Time-series VM metrics
4. **pg_clusters** - PostgreSQL cluster definitions
5. **pg_replicas** - Replica configurations
6. **pg_metrics** - PostgreSQL metrics
7. **container_registries** - Container registry configs
8. **containers** - Container definitions
9. **sync_jobs** - Container sync job history
10. **users** - User authentication

### Relationships

```
subscriptions (1) ──→ (N) vms
vms (1) ──→ (N) vm_metrics
pg_clusters (1) ──→ (N) pg_replicas
pg_clusters (1) ──→ (N) pg_metrics
container_registries (1) ──→ (N) containers
containers (1) ──→ (N) sync_jobs
```

## Security Architecture

### Authentication Flow

```
1. User login → Backend validates credentials
2. Backend generates JWT token
3. Token sent to frontend
4. Frontend stores token (memory/localStorage)
5. All subsequent requests include token in header
6. Backend validates token on each request
7. Token refresh before expiration
```

### Security Measures

- **Authentication**: JWT-based
- **Authorization**: Role-based access control (RBAC)
- **Rate Limiting**: Redis-based per-IP limiting
- **Input Validation**: Joi schema validation
- **SQL Injection Prevention**: Sequelize ORM
- **XSS Prevention**: React's built-in escaping
- **CORS**: Configured for specific origins
- **HTTPS**: Enforced in production

## Scalability Considerations

### Horizontal Scaling

- **Stateless Backend**: Can run multiple instances
- **Redis Session Store**: Shared session state
- **Load Balancer**: Cloud Load Balancing
- **Database Connection Pooling**: Efficient resource usage

### Caching Strategy

1. **Redis Cache**
   - API response caching
   - Rate limiting data
   - Session storage
   - Temporary data

2. **Frontend Cache**
   - React Query cache
   - Service Worker cache (future)
   - Browser localStorage

### Performance Optimization

- **Database Indexes**: On frequently queried columns
- **Query Optimization**: Efficient SQL queries
- **Lazy Loading**: Frontend code splitting
- **CDN**: Static asset delivery
- **Compression**: Gzip/Brotli for responses

## Monitoring & Observability

### Logging

- **Winston Logger**: Structured JSON logging
- **Log Levels**: error, warn, info, debug
- **Log Aggregation**: Cloud Logging (GCP)

### Metrics

- **Application Metrics**
  - Request rate
  - Response time
  - Error rate

- **Infrastructure Metrics**
  - CPU usage
  - Memory usage
  - Database connections
  - Cache hit rate

### Alerting

- **Error Alerts**: Critical errors trigger notifications
- **Performance Alerts**: Slow response times
- **Resource Alerts**: High resource usage
- **Custom Alerts**: Business metric thresholds

## Deployment Architecture

### Google Cloud Platform

```
Internet
    ↓
Cloud Load Balancer
    ↓
┌─────────────────────────────┐
│     Cloud Run Services      │
│  ┌──────────┐  ┌──────────┐│
│  │ Frontend │  │ Backend  ││
│  └──────────┘  └──────────┘│
└─────────────────────────────┘
    ↓               ↓
    │      ┌────────┴────────┐
    │      ▼                 ▼
    │  ┌──────────┐  ┌──────────┐
    │  │Cloud SQL │  │Redis     │
    │  │PostgreSQL│  │Memstore  │
    │  └──────────┘  └──────────┘
    │
    ▼
┌──────────┐
│   GCR    │ Container Registry
└──────────┘
```

### CI/CD Pipeline

1. **Code Push** → GitHub
2. **Tests** → Run automated tests
3. **Build** → Docker images
4. **Push** → Google Container Registry
5. **Deploy** → Cloud Run
6. **Verify** → Health checks

## Future Enhancements

- GraphQL API option
- Real-time collaboration features
- Advanced analytics dashboard
- Machine learning for cost prediction
- Multi-cloud support (AWS, Azure)
- Mobile app (React Native)
