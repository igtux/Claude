# Development Guide

## Development Environment Setup

### Required Tools

- **Node.js**: v18 or higher
- **npm**: v9 or higher
- **Docker**: v20 or higher
- **Docker Compose**: v2 or higher
- **Git**: v2.30 or higher
- **PostgreSQL**: v15 (optional if using Docker)
- **Redis**: v7 (optional if using Docker)

### IDE Recommendations

- **VS Code** with extensions:
  - ESLint
  - Prettier
  - TypeScript
  - Docker
  - PostgreSQL
  - GitLens

## Project Setup

1. **Install dependencies**
   ```bash
   npm run install:all
   ```

2. **Configure environment**
   ```bash
   # Copy example env files
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env

   # Edit with your settings
   vim backend/.env
   vim frontend/.env
   ```

3. **Start database**
   ```bash
   docker-compose up -d postgres redis
   ```

4. **Run migrations**
   ```bash
   npm run migrate
   ```

5. **Start development servers**
   ```bash
   npm run dev
   ```

## Code Style Guidelines

### TypeScript

```typescript
// Use explicit types
function getUserById(id: string): Promise<User> {
  return userService.findById(id);
}

// Use interfaces for objects
interface CreateVMRequest {
  name: string;
  instanceType: string;
  zone: string;
}

// Use enums for constants
enum VMStatus {
  RUNNING = 'running',
  STOPPED = 'stopped',
  TERMINATED = 'terminated'
}
```

### Naming Conventions

- **Files**: camelCase for .ts/.tsx, kebab-case for others
- **Components**: PascalCase
- **Functions**: camelCase
- **Constants**: UPPER_SNAKE_CASE
- **Interfaces**: PascalCase with 'I' prefix (optional)
- **Types**: PascalCase

### Code Organization

#### Backend
```typescript
// controllers/vmController.ts
export const listVMs = async (req: Request, res: Response) => {
  const vms = await vmService.getAllVMs();
  res.json({ data: vms });
};

// services/vmService.ts
export const getAllVMs = async (): Promise<VM[]> => {
  return VM.findAll();
};

// models/VM.ts
export class VM extends Model {
  // model definition
}
```

#### Frontend
```typescript
// services/api/vmApi.ts
export const fetchVMs = async (): Promise<VM[]> => {
  const { data } = await api.get('/vms');
  return data.data;
};

// hooks/useVMs.ts
export const useVMs = () => {
  return useQuery(['vms'], fetchVMs);
};

// pages/VirtualMachines.tsx
const VirtualMachines = () => {
  const { data: vms, isLoading } = useVMs();
  // component logic
};
```

## Testing

### Backend Tests

```typescript
// tests/services/vmService.test.ts
describe('VMService', () => {
  describe('getAllVMs', () => {
    it('should return all VMs', async () => {
      const vms = await vmService.getAllVMs();
      expect(vms).toBeInstanceOf(Array);
    });
  });
});
```

Run tests:
```bash
cd backend
npm test
npm run test:watch  # watch mode
npm run test:coverage  # with coverage
```

### Frontend Tests

```typescript
// src/components/__tests__/VMList.test.tsx
describe('VMList', () => {
  it('renders VM list correctly', () => {
    render(<VMList vms={mockVMs} />);
    expect(screen.getByText('web-server-01')).toBeInTheDocument();
  });
});
```

Run tests:
```bash
cd frontend
npm test
npm run test:ui  # with UI
```

## Database Migrations

### Creating a Migration

```bash
cd database/migrations
# Create new file: 002_add_feature.sql
```

Example migration:
```sql
-- 002_add_vm_tags.sql
ALTER TABLE vms ADD COLUMN tags JSONB;
CREATE INDEX idx_vms_tags ON vms USING gin(tags);
```

### Running Migrations

```bash
# Development
npm run migrate

# Production
npm run migrate:prod
```

## API Development

### Adding a New Endpoint

1. **Create route** (`backend/src/routes/`)
```typescript
router.get('/new-endpoint', authenticate, newController.handler);
```

2. **Create controller** (`backend/src/controllers/`)
```typescript
export const handler = async (req: Request, res: Response) => {
  const result = await service.doSomething();
  res.json({ data: result });
};
```

3. **Create service** (`backend/src/services/`)
```typescript
export const doSomething = async () => {
  // business logic
};
```

4. **Add tests**
```typescript
describe('New Endpoint', () => {
  it('should work', async () => {
    // test implementation
  });
});
```

## Frontend Development

### Creating a New Page

1. **Create page component** (`frontend/src/pages/`)
```typescript
const NewPage = () => {
  return (
    <Box>
      <Typography variant="h4">New Page</Typography>
    </Box>
  );
};

export default NewPage;
```

2. **Add route** (`frontend/src/App.tsx`)
```typescript
<Route path="/new-page" element={<NewPage />} />
```

3. **Add navigation** (`frontend/src/components/Layout.tsx`)
```typescript
{ text: 'New Page', icon: <Icon />, path: '/new-page' }
```

### Creating API Service

```typescript
// frontend/src/services/api/newApi.ts
import { api } from './client';

export const fetchData = async () => {
  const { data } = await api.get('/new-endpoint');
  return data;
};

export const createItem = async (payload: CreatePayload) => {
  const { data } = await api.post('/new-endpoint', payload);
  return data;
};
```

### Using React Query

```typescript
// frontend/src/hooks/useData.ts
import { useQuery, useMutation } from '@tanstack/react-query';
import * as api from '@services/api/newApi';

export const useData = () => {
  return useQuery(['data'], api.fetchData);
};

export const useCreateItem = () => {
  return useMutation(api.createItem);
};
```

## Debugging

### Backend Debugging

1. **VS Code launch.json**
```json
{
  "type": "node",
  "request": "launch",
  "name": "Debug Backend",
  "program": "${workspaceFolder}/backend/src/app.ts",
  "preLaunchTask": "npm: dev:backend",
  "outFiles": ["${workspaceFolder}/backend/dist/**/*.js"]
}
```

2. **Console logging**
```typescript
import logger from '@utils/logger';

logger.debug('Debug message');
logger.info('Info message');
logger.error('Error message', error);
```

### Frontend Debugging

1. **React DevTools**: Install browser extension
2. **Redux DevTools**: For state debugging
3. **Console logging**:
```typescript
console.log('Debug:', data);
```

## Common Tasks

### Add New Database Table

1. Create migration SQL
2. Create Sequelize model
3. Add relationships
4. Run migration
5. Update TypeScript types

### Add New API Endpoint

1. Define route
2. Create controller
3. Create service
4. Add tests
5. Update API documentation

### Add New Frontend Feature

1. Create components
2. Add API service
3. Create React Query hooks
4. Add routing
5. Update navigation

## Performance Optimization

### Backend

- Use database indexes
- Implement caching with Redis
- Use pagination for large datasets
- Optimize database queries
- Use connection pooling

### Frontend

- Code splitting with React.lazy
- Memoize expensive computations
- Optimize re-renders with React.memo
- Use virtual scrolling for large lists
- Lazy load images

## Git Workflow

1. **Create feature branch**
   ```bash
   git checkout -b feature/new-feature
   ```

2. **Make changes and commit**
   ```bash
   git add .
   git commit -m "feat: add new feature"
   ```

3. **Push and create PR**
   ```bash
   git push origin feature/new-feature
   ```

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting
- `refactor`: Code restructuring
- `test`: Tests
- `chore`: Maintenance

## Troubleshooting

### Port Already in Use

```bash
# Find process
lsof -i :3001
lsof -i :3000

# Kill process
kill -9 <PID>
```

### Database Connection Issues

```bash
# Check PostgreSQL is running
docker-compose ps

# View logs
docker-compose logs postgres

# Restart
docker-compose restart postgres
```

### NPM Dependency Issues

```bash
# Clear cache
npm cache clean --force

# Remove node_modules
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

## Resources

- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev/)
- [Express Documentation](https://expressjs.com/)
- [Sequelize Documentation](https://sequelize.org/)
- [Material-UI Documentation](https://mui.com/)
- [TanStack Query Documentation](https://tanstack.com/query/latest)
