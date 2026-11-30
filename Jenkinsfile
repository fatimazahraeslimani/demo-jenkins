pipeline {
    agent any
    stages {
        stage('Build') {
            steps {
                sh 'node -v'
                echo 'Code recupere depuis Git'
            }
        }
        stage('Test') {
            steps {
                sh 'node --test'
            }
        }
    }
}
