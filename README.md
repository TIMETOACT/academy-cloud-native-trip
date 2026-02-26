# Academy Cloud Native Trip

This repository provides a transit network-style visualization of learning paths tailored for specific employee roles.

## Project Overview

- **Dynamic Visualization:** Displays training paths in a subway-map style.
- **Configurable Trainings:** The learning content and paths are entirely configurable via the `app/lines.json` file.
- **Click2Actions:** Configurable interactive elements within the map.
- **Customizable Theme:** Colors and typography can be adjusted in `app/theme.css`.

## Customer Customizations

This project supports customer-specific configurations. The `app/lines.json` and `app/theme.css` files can be customized for individual clients in dedicated Git branches.

- **Active Customer Branches:**
  - `huk` (Customizations for HUK Coburg)

## Development Workflow & AI Guidelines

- **Branching:** AI Agents must not switch branches or commit code directly.
- **Pull Requests:** All changes to the `main` branch must go through Pull Requests.
- **Merging:** After PRs are merged into `main`, the updates are subsequently merged into the respective customer-specific branches.
- For more detailed instructions regarding AI agents, please refer to [AGENTS.md](AGENTS.md).

## Getting Started

### Prerequisites

You need a static file server to run this project locally. You can use tools like `http-server` (via npm), Python's built-in HTTP server, or Docker.

### Start the Application

1. **Start a local HTTP server:**

   **Option A: Using Node.js and `http-server`**
   ```bash
   # Run without installing (using npx)
   npx http-server app -p 8080 -o

   # OR install globally first, then run
   npm install -g http-server
   http-server app -p 8080 -o
   ```
   
   **Option B: Using Python**
   ```bash
   python3 -m http.server 8080 --directory app
   ```

   **Option C: Using Docker (NGINX)**
   ```bash
   # Build the Docker image (DockerHub will be used as default base image registry)
   docker build -t academy-cloud-native-trip .

   # Build with a custom base image registry (e.g., your company's mirror/registry)
   docker build --build-arg DOCKER_REGISTRY=my-custom-registry.com -t academy-cloud-native-trip .

   # Run the Docker container on port 8080
   docker run --rm -p 8080:80 academy-cloud-native-trip
   ```

2. Open your browser and navigate to `http://localhost:8080` (if not already opened automatically).

## Kubernetes & OpenShift Deployment

To deploy this application to Kubernetes or OpenShift, please refer to the [k8s/README.md](k8s/README.md) for installation files and detailed instructions.
