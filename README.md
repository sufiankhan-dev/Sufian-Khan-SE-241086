# Sufian Khan – SE-241086 | DevOps Lecture 08 Assignment

**Course:** DevOps – Lecture 08 (CI/CD + GitHub Actions)  
**Student:** Sufian Khan  
**Roll Number:** SE-241086  
**University:** DHA Suffa University – Computer Science Department

---

## Project Overview

A small Node.js application that is automatically built into a Docker image and pushed to Docker Hub by **GitHub Actions** every time code is pushed to `main`.

| Item | Link |
|------|------|
| GitHub Repository | https://github.com/sufiankhan-dev/Sufian-Khan-SE-241086 |
| Docker Hub Image | https://hub.docker.com/r/sufiankhan/devops-lab08 |
| Docker pull command | `docker pull sufiankhan/devops-lab08:latest` |

---

## Project Structure

```text
Sufian-Khan-SE-241086/
├── .github/
│   └── workflows/
│       └── main.yml        # CI/CD pipeline (WHEN / WHAT / HOW)
├── .dockerignore
├── app.js                  # Node.js server that returns the response text
├── Dockerfile              # Contains student name, roll number + app setup
├── package.json
└── README.md
```

---

## Pipeline Explanation (WHEN / WHAT / HOW)

### WHEN – `on:`
- `push` to `main` → build the image and **push it to Docker Hub**
- `pull_request` targeting `main` → build the image to verify the PR (no push)

### WHAT – `jobs:`
- One job called `build` running on a fresh `ubuntu-latest` server provided by GitHub.

### HOW – `steps:`
1. **Checkout code** – downloads the repository to the runner (`actions/checkout@v4`)
2. **Show project files and build info** – prints repository, event, branch, commit, files and Dockerfile
3. **Run all checks** – bonus step: `echo "All checks passed!"`
4. **Set up Docker Buildx** – prepares the Docker builder (`docker/setup-buildx-action@v3`)
5. **Login to Docker Hub** – uses encrypted repo secrets `DOCKER_USERNAME` and `DOCKER_PASSWORD` (`docker/login-action@v3`)
6. **Build and Push Docker Image** – builds the image and pushes `sufiankhan/devops-lab08:latest` and `sufiankhan/devops-lab08:<commit-sha>` (`docker/build-push-action@v5`)

---

## GitHub Secrets

Set in **Settings → Secrets and variables → Actions**:

| Secret Name | Purpose |
|---|---|
| `DOCKER_USERNAME` | Docker Hub username (`sufiankhan`) |
| `DOCKER_PASSWORD` | Docker Hub personal access token (Read & Write) |

Passwords are **never** written inside `main.yml`; they are read with `${{ secrets.DOCKER_USERNAME }}` and `${{ secrets.DOCKER_PASSWORD }}`.

---

## Run Locally

```bash
npm install
npm start                 # http://localhost:3000

docker build -t sufiankhan/devops-lab08:local .
docker run -p 3000:3000 sufiankhan/devops-lab08:local
```

---

## Assignment Tasks Covered

| # | Task | Status |
|---|------|--------|
| 1 | Pipeline runs with all steps green in the GitHub Actions tab | Done |
| 2 | Docker image appears on Docker Hub — https://hub.docker.com/r/sufiankhan/devops-lab08 | Done |
| 3 | `pull_request` trigger added, PR opened, pipeline verified on PR | Done |
| 4 | `app.js` response text changed, pushed, pipeline ran again automatically | Done |
| 5 | Bonus: `echo "All checks passed!"` step before Docker build | Done |
