#!/bin/bash

# Deployment script for GCP Management Platform

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
PROJECT_ID=${GCP_PROJECT_ID:-"your-project-id"}
REGION=${GCP_REGION:-"us-central1"}
BACKEND_IMAGE="gcr.io/${PROJECT_ID}/gcp-management-backend"
FRONTEND_IMAGE="gcr.io/${PROJECT_ID}/gcp-management-frontend"

echo -e "${GREEN}Starting deployment for GCP Management Platform${NC}"

# Build backend
echo -e "${YELLOW}Building backend image...${NC}"
docker build -f docker/backend.Dockerfile -t ${BACKEND_IMAGE}:latest .

# Build frontend
echo -e "${YELLOW}Building frontend image...${NC}"
docker build -f docker/frontend.Dockerfile -t ${FRONTEND_IMAGE}:latest .

# Push images to GCR
echo -e "${YELLOW}Pushing images to Google Container Registry...${NC}"
docker push ${BACKEND_IMAGE}:latest
docker push ${FRONTEND_IMAGE}:latest

# Deploy to Cloud Run
echo -e "${YELLOW}Deploying backend to Cloud Run...${NC}"
gcloud run deploy gcp-management-backend \
  --image ${BACKEND_IMAGE}:latest \
  --platform managed \
  --region ${REGION} \
  --allow-unauthenticated \
  --project ${PROJECT_ID}

echo -e "${YELLOW}Deploying frontend to Cloud Run...${NC}"
gcloud run deploy gcp-management-frontend \
  --image ${FRONTEND_IMAGE}:latest \
  --platform managed \
  --region ${REGION} \
  --allow-unauthenticated \
  --project ${PROJECT_ID}

echo -e "${GREEN}Deployment completed successfully!${NC}"
