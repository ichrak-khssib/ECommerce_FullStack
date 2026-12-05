
pipeline {
    agent any
    triggers {
    pollSCM('H/1 * * * *')
}

    stages {

        stage('Checkout GitHub') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/ichrak-khssib/ECommerce_FullStack.git'
            }
        }

        stage('Build Backend') {
            steps {
                dir('ecom-backend') {
                    sh 'chmod +x mvnw'
                    sh './mvnw clean package -DskipTests'
                }
            }
        }

        stage('Build Docker Images') {
            steps {
                sh 'docker build -t khssib/ecom-backend:1.0.2 ./ecom-backend'
		sh 'docker build -t khssib/ecom-frontend:1.0.1 ./ecom-frontend'
            }
        }

        stage('Push Docker Images') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-credentials',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_PASS'
                )]) {
                    sh 'echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin'
                    sh 'docker push khssib/ecom-backend:1.0.2'
		    sh 'docker push khssib/ecom-frontend:1.0.1'
                    sh 'docker logout'
                }
            }
        }

        stage('Deploy Containers') {
            steps {
                withCredentials([
                    string(credentialsId: 'db-password', variable: 'DB_PASSWORD'),
                    string(credentialsId: 'jwt-secret', variable: 'JWT_SECRET')
                ]) {
                    sh 'docker compose up -d --remove-orphans'
                }
            }
        }
    }

    post {
        success {
            echo 'Build, Push and Deployment completed successfully!'
        }
        failure {
            echo 'Pipeline failed. Check the stage logs.'
        }
    }
}
