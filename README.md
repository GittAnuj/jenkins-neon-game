# Neon Arena — Java WAR + Jenkins + Maven + SonarQube

A small, modern gaming dashboard web application designed for CI/CD practice. It is a Java 17 Maven WAR project with a responsive HTML/CSS/JavaScript interface, a Jakarta Servlet health endpoint, a JUnit test, and a Jenkins pipeline that runs tests, SonarQube analysis, and packages a WAR.

## Application features

- Modern dark/neon gaming dashboard UI
- Responsive layout for desktop and mobile
- Game cards, category filters, search, and a featured game panel
- Interactive "Launch game" demo buttons (front-end demo only)
- Java servlet health endpoint at `/api/health`

## Requirements

- JDK 17
- Maven 3.8+
- Jenkins with Pipeline, Git, JUnit and Workspace Cleanup plugins
- SonarQube server and SonarQube Scanner for Jenkins plugin
- Apache Tomcat 10.1+ (Jakarta Servlet 6 compatible)

> Important: This project uses `jakarta.servlet` and is intended for Tomcat 10.1+. It will not run correctly on Tomcat 9 without migrating the servlet API back to `javax.servlet`.

## Build locally

From the project root:

```bash
java -version
mvn -version
mvn clean test
mvn clean package
```

The WAR will be generated at:

```text
target/neon-arena.war
```

Deploy it to Tomcat 10.1+ by copying it into Tomcat's `webapps` directory. Open:

```text
http://YOUR_TOMCAT_HOST:8080/neon-arena/
```

Health endpoint:

```text
http://YOUR_TOMCAT_HOST:8080/neon-arena/api/health
```

## Jenkins setup

### 1. Install/configure tools

In **Manage Jenkins → Tools** configure:

- JDK installation name: `Java17` (point it to a JDK 17 installation, or use your Jenkins-managed JDK)
- Maven installation name: `Maven3`

The names must exactly match the `tools` block in the Jenkinsfile. If your Jenkins agents already have Java and Maven installed and configured globally, you can remove the `tools` block and use the installed commands from PATH.

### 2. Configure SonarQube

1. Install the **SonarQube Scanner for Jenkins** plugin.
2. Go to **Manage Jenkins → System → SonarQube servers**.
3. Add a server and set its name to exactly `SonarQube`.
4. Configure the server URL and select a Jenkins credential containing a SonarQube token.
5. Save.

The Jenkinsfile uses `withSonarQubeEnv('SonarQube')`. Do not put a SonarQube token directly in source code.

### 3. Create the pipeline

- Push this project to a Git repository.
- In Jenkins, create a **Pipeline** job.
- Select **Pipeline script from SCM**.
- Choose Git and provide your repository URL and credentials if required.
- Set Script Path to `Jenkinsfile`.
- Save and click **Build Now**.

Pipeline stages:

1. Checkout
2. Compile and Unit Test
3. SonarQube Quality Analysis
4. Package WAR and archive artifact

### 4. Quality Gate (optional enhancement)

To make Jenkins wait for the SonarQube Quality Gate, configure a SonarQube webhook pointing to:

```text
http://YOUR_JENKINS_URL/sonarqube-webhook/
```

Then add a `waitForQualityGate` stage after analysis. For example:

```groovy
stage('Quality Gate') {
    steps {
        timeout(time: 5, unit: 'MINUTES') {
            waitForQualityGate abortPipeline: true
        }
    }
}
```

Place it after the SonarQube analysis stage and before packaging. The webhook is required for the callback.

## Project structure

```text
neon-arena/
├── Jenkinsfile
├── pom.xml
├── sonar-project.properties
├── README.md
└── src
    ├── main
    │   ├── java/com/practice/arena/HealthServlet.java
    │   └── webapp
    │       ├── index.html
    │       ├── assets/css/styles.css
    │       ├── assets/js/app.js
    │       └── WEB-INF/web.xml
    └── test
        └── java/com/practice/arena/GameCatalogTest.java
```

## Practice tasks

1. Run the app locally with Tomcat.
2. Push the code to GitHub.
3. Build the WAR from Jenkins.
4. Configure SonarQube and inspect code issues.
5. Add a deployment stage to copy the WAR to a Tomcat server.
6. Add email notifications for success/failure.
7. Run the pipeline on a labeled Jenkins worker using `agent { label 'worker1' }`.

This is a learning/demo application. The game launch buttons are UI demonstrations; no real game engine, user login, payment, or database is included.
