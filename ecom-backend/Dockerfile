
# Java 21 runtime
FROM eclipse-temurin:21-jre-noble

# Working directory inside the container
WORKDIR /app

# Copy the generated JAR into the image
COPY target/sb-ecom-0.0.1-SNAPSHOT.jar app.jar

# Application port
EXPOSE 8080

# Start Spring Boot application
ENTRYPOINT ["java", "-jar", "app.jar"]
