pipeline {
 agent any

 stages {

  stage('Build Images') {
   steps {
    sh 'docker-compose build'
   }
  }

  stage('Deploy') {
   steps {
    sh 'docker-compose down'
    sh 'docker-compose up -d'
   }
  }

 }
}
