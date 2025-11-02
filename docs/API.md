# API Documentation

## Base URL

```
Development: http://localhost:3001/api
Production: https://your-domain.com/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

### Obtaining a Token

**POST /api/auth/login**

Request:
```json
{
  "email": "user@example.com",
  "password": "your-password"
}
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "fullName": "John Doe",
    "role": "admin"
  }
}
```

## API Endpoints

### Authentication

#### Login
`POST /api/auth/login`

#### Register
`POST /api/auth/register`

Request:
```json
{
  "email": "user@example.com",
  "password": "secure-password",
  "fullName": "John Doe"
}
```

#### Refresh Token
`POST /api/auth/refresh`

Request:
```json
{
  "refreshToken": "your-refresh-token"
}
```

---

### GCP Subscriptions

#### List All Subscriptions
`GET /api/subscriptions`

Query Parameters:
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 10)
- `status` (string): Filter by status

Response:
```json
{
  "data": [
    {
      "id": "uuid",
      "name": "Production Subscription",
      "projectId": "my-gcp-project",
      "billingAccount": "012345-ABCDEF-GHIJKL",
      "monthlyCost": 1234.56,
      "status": "active",
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-15T00:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50
  }
}
```

#### Get Subscription Details
`GET /api/subscriptions/:id`

#### Create Subscription
`POST /api/subscriptions`

Request:
```json
{
  "name": "New Subscription",
  "projectId": "my-new-project",
  "billingAccount": "012345-ABCDEF-GHIJKL"
}
```

#### Update Subscription
`PUT /api/subscriptions/:id`

#### Delete Subscription
`DELETE /api/subscriptions/:id`

#### Get Billing Information
`GET /api/subscriptions/:id/billing`

Query Parameters:
- `startDate` (string): Start date (YYYY-MM-DD)
- `endDate` (string): End date (YYYY-MM-DD)

---

### Virtual Machines

#### List All VMs
`GET /api/vms`

Query Parameters:
- `page` (number)
- `limit` (number)
- `status` (string): running, stopped, terminated
- `subscriptionId` (string)

Response:
```json
{
  "data": [
    {
      "id": "uuid",
      "name": "web-server-01",
      "instanceType": "n1-standard-1",
      "zone": "us-central1-a",
      "status": "running",
      "publicIp": "35.192.123.45",
      "privateIp": "10.128.0.2",
      "costPerHour": 0.0475,
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25
  }
}
```

#### Get VM Details
`GET /api/vms/:id`

#### Create VM
`POST /api/vms`

Request:
```json
{
  "name": "new-vm",
  "instanceType": "n1-standard-2",
  "zone": "us-central1-a",
  "subscriptionId": "uuid",
  "tags": {
    "environment": "production",
    "team": "backend"
  }
}
```

#### Update VM
`PUT /api/vms/:id`

#### Delete VM
`DELETE /api/vms/:id`

#### Start VM
`POST /api/vms/:id/start`

#### Stop VM
`POST /api/vms/:id/stop`

#### Restart VM
`POST /api/vms/:id/restart`

#### Get VM Metrics
`GET /api/vms/:id/metrics`

Query Parameters:
- `startTime` (string): ISO 8601 timestamp
- `endTime` (string): ISO 8601 timestamp
- `interval` (string): 1m, 5m, 1h, 1d

Response:
```json
{
  "data": [
    {
      "timestamp": "2024-01-15T12:00:00Z",
      "cpuUsage": 45.2,
      "memoryUsage": 62.8,
      "diskUsage": 38.5,
      "networkInBytes": 1048576,
      "networkOutBytes": 524288
    }
  ]
}
```

---

### PostgreSQL

#### List All Clusters
`GET /api/postgres/clusters`

Response:
```json
{
  "data": [
    {
      "id": "uuid",
      "name": "production-cluster",
      "masterHost": "10.0.1.10",
      "masterPort": 5432,
      "status": "healthy",
      "version": "15.2",
      "replicaCount": 2
    }
  ]
}
```

#### Get Cluster Details
`GET /api/postgres/clusters/:id`

#### Register Cluster
`POST /api/postgres/clusters`

Request:
```json
{
  "name": "new-cluster",
  "masterHost": "10.0.1.20",
  "masterPort": 5432,
  "masterUser": "postgres",
  "databaseName": "mydb",
  "version": "15.2"
}
```

#### Get Cluster Replicas
`GET /api/postgres/clusters/:id/replicas`

Response:
```json
{
  "data": [
    {
      "id": "uuid",
      "host": "10.0.1.11",
      "port": 5432,
      "replicationLagBytes": 0,
      "replicationLagSeconds": 0,
      "status": "replicating",
      "isSync": true
    }
  ]
}
```

#### Get Replication Status
`GET /api/postgres/clusters/:id/replication-status`

Response:
```json
{
  "master": {
    "host": "10.0.1.10",
    "status": "healthy",
    "writeAheadLog": "0/3000000"
  },
  "replicas": [
    {
      "host": "10.0.1.11",
      "lagBytes": 0,
      "lagSeconds": 0,
      "status": "streaming"
    }
  ]
}
```

#### Get Cluster Metrics
`GET /api/postgres/clusters/:id/metrics`

Query Parameters:
- `startTime` (string)
- `endTime` (string)

Response:
```json
{
  "data": [
    {
      "timestamp": "2024-01-15T12:00:00Z",
      "queriesPerSecond": 245.6,
      "activeConnections": 15,
      "maxConnections": 100,
      "cacheHitRatio": 98.5,
      "transactionRate": 180.2
    }
  ]
}
```

#### Trigger Failover
`POST /api/postgres/clusters/:id/failover`

Request:
```json
{
  "targetReplicaId": "uuid"
}
```

---

### Docker

#### List All Containers
`GET /api/docker/containers`

Query Parameters:
- `environment` (string): production, staging, development
- `status` (string): running, stopped, pending

Response:
```json
{
  "data": [
    {
      "id": "uuid",
      "imageName": "my-app",
      "tag": "v1.2.3",
      "environment": "production",
      "status": "running",
      "containerId": "abc123def456",
      "host": "prod-server-01",
      "lastSynced": "2024-01-15T12:00:00Z"
    }
  ]
}
```

#### Get Container Details
`GET /api/docker/containers/:id`

#### Register Container
`POST /api/docker/containers`

Request:
```json
{
  "registryId": "uuid",
  "imageName": "my-app",
  "tag": "latest",
  "environment": "production",
  "portMappings": {
    "80": "8080",
    "443": "8443"
  },
  "envVariables": {
    "NODE_ENV": "production",
    "API_URL": "https://api.example.com"
  }
}
```

#### List Registries
`GET /api/docker/registries`

#### Add Registry
`POST /api/docker/registries`

Request:
```json
{
  "name": "My Registry",
  "url": "https://gcr.io/my-project",
  "registryType": "gcr",
  "credentials": {
    "username": "user",
    "password": "encrypted-password"
  }
}
```

#### Trigger Container Sync
`POST /api/docker/sync`

Request:
```json
{
  "containerId": "uuid",
  "sourceEnvironment": "staging",
  "targetEnvironment": "production"
}
```

Response:
```json
{
  "jobId": "uuid",
  "status": "pending",
  "message": "Sync job created successfully"
}
```

#### Get Sync Jobs
`GET /api/docker/sync/jobs`

Query Parameters:
- `status` (string)
- `containerId` (string)

#### Get Sync Job Details
`GET /api/docker/sync/jobs/:id`

Response:
```json
{
  "id": "uuid",
  "containerId": "uuid",
  "jobType": "sync",
  "status": "completed",
  "sourceEnvironment": "staging",
  "targetEnvironment": "production",
  "logs": "Sync completed successfully...",
  "startedAt": "2024-01-15T12:00:00Z",
  "completedAt": "2024-01-15T12:05:30Z"
}
```

#### Get Container Logs
`GET /api/docker/containers/:id/logs`

Query Parameters:
- `tail` (number): Number of lines from end (default: 100)
- `since` (string): ISO timestamp

---

## Error Responses

All errors follow this format:

```json
{
  "status": "error",
  "message": "Description of the error"
}
```

### HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `429` - Too Many Requests
- `500` - Internal Server Error

## Rate Limiting

- Window: 15 minutes
- Max Requests: 100 per IP
- Header: `X-RateLimit-Remaining`

## WebSocket API

Connect to: `ws://localhost:3001` or `wss://your-domain.com`

### Events

**Client → Server:**
- `subscribe` - Subscribe to updates
- `ping` - Keep-alive

**Server → Client:**
- `vm:status` - VM status change
- `postgres:lag` - Replication lag update
- `docker:sync` - Sync job update
- `metrics:update` - Real-time metrics

Example:
```json
{
  "type": "vm:status",
  "data": {
    "vmId": "uuid",
    "status": "running"
  }
}
```
