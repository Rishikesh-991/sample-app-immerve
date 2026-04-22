# 🚀 CI/CD Pipeline Project (DevOps Assignment)

## 📌 Overview

This project demonstrates a complete **CI/CD pipeline** that automatically builds, tests, and deploys a containerized application to a Kubernetes cluster. It also includes **monitoring using Prometheus and Grafana**.

---

## 🧰 Tech Stack

* **Source Control:** GitHub
* **CI/CD Tool:** Jenkins
* **Containerization:** Docker
* **Orchestration:** Kubernetes (Minikube)
* **Cloud:** AWS EC2
* **Monitoring:** Prometheus + Grafana

---

## 📂 Project Structure

```
.
├── app/
│   ├── Dockerfile
│   ├── app.js
│   ├── package.json
│   
├── docker-compose.yml
├── jenkinsfile
├── k8s-menifest/
│   ├── deployment.yml
│   └── service.yml
├── README.md
```

---

## ⚙️ CI/CD Pipeline Flow

```
Developer
   ↓
Git Push (GitHub)
   ↓
Jenkins Pipeline Trigger
   ↓
Build Docker Image
   ↓
Push to Registry
   ↓
Deploy to Kubernetes
   ↓
Monitoring (Prometheus + Grafana)
```

---

## 🐳 Step 1: Dockerization

### Build Image

```
docker build -t sample-app .
```

### Run Container

```
docker run -p 3000:3000 sample-app
```

---

## 🔄 Step 2: Jenkins Pipeline

### Pipeline Stages

1. **Checkout**

   * Pull code from GitHub

2. **Build**

   * Build Docker image

3. **Test**

   * Basic validation of app

4. **Push**

   * Push image to Docker Hub / Registry

5. **Deploy**

   * Deploy to Kubernetes

---

## ☸️ Step 3: Kubernetes Deployment

### Apply Deployment

```
kubectl apply -f k8s-menifest/deployment.yml
```

### Apply Service

```
kubectl apply -f k8s-menifest/service.yml
```

### Check Pods

```
kubectl get pods
```

---

## 🌐 Application Access

```
http://<EC2-PUBLIC-IP>:30007
```

Example:

```
http://43.205.239.107:3000
```

---

## 📊 Step 4: Monitoring Setup

### Prometheus

Port forward:

```
kubectl port-forward svc/prometheus-server 9090:80 --address 0.0.0.0
```

Access:

```
http://43.205.239.107:9090
```

---

### Grafana

Port forward:

```
kubectl port-forward svc/grafana 3001:80 --address 0.0.0.0
```

Access:

```
http://43.205.239.107:3001
```

### Login Credentials

```
Username: admin
Password: (get using below command)
```

```
kubectl get secret grafana -o jsonpath="{.data.admin-password}" | base64 --decode
```

---

## 📈 Metrics Monitored

### ✅ Infrastructure Metrics

* CPU Usage
* Memory Usage
* Disk Usage
* Network Traffic

### ✅ Kubernetes Metrics

* Pod Status
* Node Health
* Deployment Replicas
* Container Restarts

### ✅ Application Metrics

* Request Handling
* Container Health

---

## 📊 Grafana Dashboards Used

* Node Exporter Full Dashboard
* Kubernetes Cluster Monitoring
* Custom Pod Monitoring Dashboard

---

## ⚠️ Important Notes

* `node_modules/` is excluded using `.gitignore`
* Ensure ports are open in AWS Security Group:

  * 3000 (App)
  * 9090 (Prometheus)
  * 3001 (Grafana)

---

## 🎯 Deliverables

✔ GitHub Repository
✔ Dockerfile
✔ Jenkins Pipeline (Jenkinsfile)
✔ Kubernetes Deployment Files
✔ Running Application URL
✔ Monitoring Dashboard

---

## 🧠 Conclusion

This project successfully demonstrates a **complete DevOps lifecycle**:

* Automated CI/CD pipeline
* Containerized deployment
* Kubernetes orchestration
* Real-time monitoring

---

## 👨‍💻 Author

**Rishikesh Kourav**
DevOps Engineer 

---

