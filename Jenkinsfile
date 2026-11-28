pipeline {
    agent any

    stages {
        stage('checkout') {
          git branch: 'main', credentialsId: 'github_cred', url: 'https://github.com/sarangi369/jenkins-neon-game.git'
        }
        
    }
}
