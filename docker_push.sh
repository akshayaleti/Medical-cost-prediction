#!/bin/bash

# Check if username is provided
if [ -z "$1" ]; then
    echo "Usage: ./docker_push.sh <docker_hub_username>"
    echo "Example: ./docker_push.sh johndoe"
    exit 1
fi

USERNAME=$1
IMAGE_NAME="medical-ai"
TAG="latest"

echo "Building the Docker image..."
docker build -t ${USERNAME}/${IMAGE_NAME}:${TAG} .

echo "Logging in to Docker Hub (if you haven't already)..."
docker login

echo "Pushing the Docker image to Docker Hub..."
docker push ${USERNAME}/${IMAGE_NAME}:${TAG}

echo "Success! Your image is available at https://hub.docker.com/r/${USERNAME}/${IMAGE_NAME}"
