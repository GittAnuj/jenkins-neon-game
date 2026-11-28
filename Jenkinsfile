pipeline {
    agent any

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
        stage('Docker-image') {
            steps {
                sh 'sudo docker build -t neon-game:v1 .'
            }
        }
    }
}
