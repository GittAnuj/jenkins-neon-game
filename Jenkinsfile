pipeline {
    agent { label 'worker01' }

    environment {
        IMAGE_NAME = "neon-game-app"
        S3_BUCKET  = "decbucket5"
        NEXUS_URL  = "3.110.37.172:8081"
    }

    stages {
        stage('Git Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/GittAnuj/jenkins-neon-game.git'
            }
        }

        stage('Maven Build') {
            steps {
                sh 'mvn clean package'
            }
        }

        stage('Upload to Nexus') {
            steps {
                script {
                    def warFile = sh(script: "ls target/*.war 2>/dev/null | head -n 1", returnStdout: true).trim()
                    def jarFile = sh(script: "ls target/*.jar 2>/dev/null | head -n 1", returnStdout: true).trim()
                    def artifactFile = warFile ? warFile : jarFile
                    def artifactType = warFile ? 'war' : 'jar'

                    nexusArtifactUploader(
                        nexusVersion: 'nexus3',
                        protocol: 'http',
                        nexusUrl: "${NEXUS_URL}",
                        groupId: 'com.exam',
                        version: '1.0-SNAPSHOT',
                        repository: 'maven-snapshots',
                        credentialsId: 'nexus-cred',
                        artifacts: [
                            [
                                artifactId: 'jenkins-neon-game',
                                classifier: '',
                                file: "${artifactFile}",
                                type: "${artifactType}"
                            ]
                        ]
                    )
                }
            }
        }

        stage('Upload to S3') {
            steps {
                sh '''
                    if ls target/*.war 1> /dev/null 2>&1; then
                        aws s3 cp target/*.war s3://${S3_BUCKET}/
                    else
                        aws s3 cp target/*.jar s3://${S3_BUCKET}/
                    fi
                '''
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t ${IMAGE_NAME}:latest .'
            }
        }

        stage('Run Docker Container') {
            steps {
                sh '''
                    docker stop neon-game-container || true
                    docker rm neon-game-container || true
                    docker run -d --name neon-game-container -p 8085:8080 ${IMAGE_NAME}:latest
                '''
            }
        }
    }
}
