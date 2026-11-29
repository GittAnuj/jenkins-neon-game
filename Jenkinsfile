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
            docker rm -f $(docker ps -aq) 2>/dev/null || true
            docker images -aq | xargs -r docker rmi -f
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
                sh 'docker run -it --name neon-game-conatiner -p 8050:8080 neon-game:v1 '
            }
        }
    }
}
