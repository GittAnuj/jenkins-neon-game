
# Stage 1: Build Java application using Maven
FROM maven:3.9-eclipse-temurin-17 AS build

WORKDIR /app

# Copy project source code
COPY . .

# Build WAR file
RUN mvn clean package -DskipTests

# Stage 2: Deploy application on Tomcat
FROM tomcat:10.1-jre21-temurin

# Remove default Tomcat applications
RUN rm -rf /usr/local/tomcat/webapps/*

# Copy generated WAR file into Tomcat
COPY --from=build /app/target/neon-arena.war \
    /usr/local/tomcat/webapps/neon-arena.war

# Expose Tomcat port
EXPOSE 8080

# Start Tomcat
CMD ["catalina.sh", "run"]
