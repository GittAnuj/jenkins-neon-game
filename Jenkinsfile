pipeline {
    agent any

    tools {
        jdk 'Java17'
        // Configure this Maven installation in Manage Jenkins > Tools as 'Maven3'
        maven 'Maven3'
    }

    environment {
        SONARQUBE_ENV = 'SonarQube'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Compile and Unit Test') {
            steps {
                sh 'mvn -B clean test'
            }
            post {
                always {
                    junit allowEmptyResults: true, testResults: 'target/surefire-reports/*.xml'
                }
            }
        }

        stage('SonarQube Quality Analysis') {
            steps {
                // Configure a SonarQube server named "SonarQube" in
                // Manage Jenkins > System > SonarQube servers.
                withSonarQubeEnv("${SONARQUBE_ENV}") {
                    sh 'mvn -B sonar:sonar'
                }
            }
        }

        stage('Package WAR') {
            steps {
                sh 'mvn -B package -DskipTests'
                archiveArtifacts artifacts: 'target/*.war', fingerprint: true
            }
        }
    }

    post {
        success {
            echo 'Neon Arena WAR package created successfully.'
        }
        failure {
            echo 'Pipeline failed. Review the stage logs above.'
        }
        always {
            cleanWs()
        }
    }
}
