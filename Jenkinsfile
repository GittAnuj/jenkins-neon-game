pipeline {
    agent {
        label 'worker1'
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    credentialsId: 'github_cred',
                    url: 'https://github.com/sarangi369/jenkins-neon-game.git'
            }
        }
        stage('Packaging') {
            steps {
                sh 'mvn clean package'
            }
        }
        stage('Docker Cleanup') {
            steps {
                sh '''
                    docker rm -f neon-game-container 2>/dev/null || true
                    docker rmi -f neon-game:v1 2>/dev/null || true
                '''
            }
        }
        stage('Docker-image') {
            steps {
                sh 'docker build -t neon-game:v1 .'
            }
        }
        stage('Docker-conatiner') {
            steps {
                sh 'docker run -d --name neon-game-container -p 8050:8080 neon-game:v1'
            }
        }
    }
}
