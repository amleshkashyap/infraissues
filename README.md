## Steps
1. Clone the repository
2. Update the Java version if required - in the `build.gradle` file, change `languageVersion = JavaLanguageVersion.of(17)` - update `17` with the relevant version installed on your system
3. In `src/main/resources/application.properties` file, update the `spring.datasource.username` and `spring.datasource.password` to the root username/password on your system.
4. Make gradlew an executable by running `chmod +x gradlew` on your IDE/unix terminal.
5. In `frontend/vite.config.js`, update `target: 'http://localhost:7002'` if you change the port number via `server.port=7002` in the `src/main/resources/application.properties` file.
6. If you are freshly setting up, create a database in your MySQL instance using `create database infraissues;`