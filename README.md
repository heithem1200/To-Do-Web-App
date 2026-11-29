# To-Do Web App – DevOps CI/CD

A simple To-Do web app used to demonstrate a CI/CD pipeline with **GitHub**, **Docker** and **Jenkins**.

| Service  | Container       | Tech             | Port  |
|----------|-----------------|------------------|-------|
| Frontend | `todo-frontend` | HTML/JS + Nginx  | 3000  |
| Backend  | `todo-backend`  | Node.js Express  | 8000  |
| Database | `todo-mongo`    | MongoDB          | —     |

```
todo-web-app/
├── client/            Dockerfile, nginx.conf, index.html, app.js, style.css
├── server/            Dockerfile, server.js, package.json
├── docker-compose.yml
└── Jenkinsfile
```

## Run with Docker

```bash
docker compose up -d --build
```

Open http://localhost:3000. Stop with `docker compose down`.

API: `GET /api/todos`, `POST /api/todos`, `PUT /api/todos/:id`, `DELETE /api/todos/:id`, `GET /api/health`.

## GitHub workflow

```bash
git init
git add .
git commit -m "First commit"
git remote add origin https://github.com/heithem1200/To-Do-Web-App.git
git push -u origin master

git checkout -b dockerfileclient
git add client/Dockerfile
git commit -m "Creation du Dockerfile client"
git push origin dockerfileclient
```

Open a Pull Request on GitHub and merge it. Repeat with `dockerfileserver`, `dockercompose` and `jenkinsfile` branches.

## Jenkins

```bash
brew install jenkins-lts
brew services start jenkins-lts
```

1. Open http://localhost:8080 and finish the setup.
2. **New Item** → **Pipeline**.
3. **Build Triggers** → **Poll SCM** → `H/2 * * * *`.
4. **Pipeline** → **Pipeline script from SCM** → **Git** → your repo URL, branch `*/master`, script path `Jenkinsfile`.
5. **Build Now**.

Pipeline stages: **Checkout → Setup → Build → Run (Docker) → Smoke Test → Archive**.
