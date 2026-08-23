FROM eclipse-temurin:21-jdk-alpine AS build
WORKDIR /workspace/app

# Copy Maven wrapper configuration
COPY mvnw .
COPY .mvn .mvn
COPY pom.xml .
COPY src src

# Run build packaging skipping unit tests
RUN chmod +x mvnw && ./mvnw clean package -DskipTests

# Run stage container
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
VOLUME /tmp
COPY --from=build /workspace/app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
