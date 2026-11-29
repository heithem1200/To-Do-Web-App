pipeline {
    agent any

    environment {
        PATH = "/opt/homebrew/bin:/usr/local/bin:${env.PATH}"
    }

    stages {
        stage('Checkout') {
            steps {
                echo '--- Stage 1: Checkout ---'
                checkout scm
            }
        }

        stage('Setup') {
            steps {
                echo '--- Stage 2: Setup & Clean ---'
                sh 'docker compose version'
                sh 'docker compose down --volumes --remove-orphans || true'
                sh 'docker rm -f todo-frontend todo-backend todo-mongo || true'
            }
        }

        stage('Build') {
            steps {
                echo '--- Stage 3: Build Images ---'
                sh 'docker compose build'
            }
        }

        stage('Run (Docker)') {
            steps {
                echo '--- Stage 4: Run Containers ---'
                sh 'docker compose up -d'
            }
        }

        stage('Smoke Test') {
            steps {
                echo '--- Stage 5: Smoke Tests ---'
                sh '''
                    for i in $(seq 1 30); do
                        if curl -sf http://localhost:8000/api/health > /dev/null && curl -sf http://localhost:3000 > /dev/null; then
                            echo "Smoke tests passed: ports 8000 and 3000 respond"
                            exit 0
                        fi
                        echo "Waiting for services..."
                        sleep 3
                    done
                    echo "Smoke tests failed"
                    exit 1
                '''
            }
        }

        stage('Archive') {
            steps {
                echo '--- Stage 6: Archiving Logs ---'
                sh 'docker compose logs backend > backend.log || true'
                sh 'docker compose logs frontend > frontend.log || true'
                sh 'docker compose logs mongo > mongo.log || true'
                archiveArtifacts artifacts: '*.log', allowEmptyArchive: true
            }
        }
    }
}
