ARG DOCKER_REGISTRY=docker.io
FROM ${DOCKER_REGISTRY}/nginx:alpine

# Copy the static application files to the NGINX web root
COPY app/ /usr/share/nginx/html/

# Expose port 80
EXPOSE 80

# Start NGINX
CMD ["nginx", "-g", "daemon off;"]
