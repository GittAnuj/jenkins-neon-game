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
        stage('Delete cache') {
            steps {
                sh 'sudo docker rmi -f $(sudo docker images -aq)'
            }
        }
        stage('Docker-image') {
            steps {
                sh 'docker build -t neon-game:v1 .'
            }
        }
                stage('Docker-conatiner') {
            steps {
                sh 'docker run -it --name neon-game-conatiner -p 8050:8080 neon-game:v1 '
            }
        }
    }
}
