# Kubernetes & OpenShift Deployment

This directory contains the necessary YAML files to deploy the `academy-cloud-native-trip` application to Kubernetes or OpenShift.

## Prerequisites

1.  A Kubernetes or OpenShift cluster.
2.  `kubectl` or `oc` CLI configured to communicate with your cluster.
3.  The Docker image pushed to a container registry.
4.  An Image Pull Secret must be manually created in your cluster.

## 1. Create the Image Pull Secret

Before deploying the application, you must create an image pull secret named `cloud-native-trip-pull-secret`. This secret allows the cluster to authenticate with your container registry and pull the custom image.

```bash
# Use 'kubectl' or 'oc' based on your cluster type
kubectl create secret docker-registry cloud-native-trip-pull-secret \
  --docker-server=<YOUR_REGISTRY_SERVER> \
  --docker-username=<YOUR_USERNAME> \
  --docker-password=<YOUR_PASSWORD> \
  --docker-email=<YOUR_EMAIL>
```

*(Note: Replace the variables in angle brackets with your actual registry credentials.)*

## 2. Deploy the Application

The `deployment.yaml` file is designed to accept the image name/label dynamically from the command line using `envsubst`.

### Step 2.1: Export the Image Name
Set the `IMAGE_NAME` environment variable to point to your desired container image and tag:

```bash
export IMAGE_NAME="your-registry.com/your-repo/academy-cloud-native-trip:latest"
```

### Step 2.2: Apply the Resources

```bash
# Use 'kubectl' or 'oc' based on your cluster type

# 1. Apply Deployment (with image name substitution)
envsubst < deployment.yaml | kubectl apply -f -

# 2. Apply Service
kubectl apply -f service.yaml

# 3. Apply Ingress (for Kubernetes)
kubectl apply -f ingress.yaml
# 3. Apply Route (for OpenShift)
# oc apply -f route.yaml
```

## Maintenance

To update the application to a new image tag later, you can reuse the deployment command:

```bash
export IMAGE_NAME="your-registry.com/your-repo/academy-cloud-native-trip:v2.0"
envsubst < deployment.yaml | kubectl apply -f -
# or for OpenShift:
# envsubst < deployment.yaml | oc apply -f -
```
