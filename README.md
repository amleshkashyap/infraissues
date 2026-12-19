## Steps
1. Clone the repository
2. Update the Java version if required - in the `build.gradle` file, change `languageVersion = JavaLanguageVersion.of(17)` - update `17` with the relevant version installed on your system
3. In `src/main/resources/application.properties` file, update the `spring.datasource.username` and `spring.datasource.password` to the root username/password on your system.
4. Make gradlew an executable by running `chmod +x gradlew` on your IDE/unix terminal.
5. In `frontend/vite.config.js`, update `target: 'http://localhost:7002'` if you change the port number via `server.port=7002` in the `src/main/resources/application.properties` file.
6. If you are freshly setting up, create a database in your MySQL instance using `create database infraissues;`


* You could contact me on [LinkedIn](https://www.linkedin.com/in/amleshkashyap) for helping setting it up or understanding the codebase and known problems.
* Email sending has been setup using Google Cloud with a personal email - it should be easy to switch to a standard email sending service.


## Runtime Images
### Login Screen
<img width="550" height="550" alt="image" src="https://github.com/user-attachments/assets/8c5372dc-b914-461e-8329-9d304ab23e17" />

### Admin Dashboard
<img width="1000" height="600" alt="image" src="https://github.com/user-attachments/assets/55ca9247-b5b4-41c5-b754-66bf7c88763b" />

### Raise Issue
<img width="530" height="650" alt="image" src="https://github.com/user-attachments/assets/3fe042a5-0d4b-40e1-b0ad-337c4cd150e4" />

### Staff Issues
<img width="1000" height="350" alt="image" src="https://github.com/user-attachments/assets/121afa57-c9a9-4695-ae5c-05b14af1a0c3" />

### Check Websocket Connection
<img width="1070" height="420" alt="image" src="https://github.com/user-attachments/assets/4c28f33b-018c-4ac0-b4e1-ba9bfff47afe" />

### Jobrunr Dashboard
<img width="1250" height="620" alt="image" src="https://github.com/user-attachments/assets/7d69dc92-ffe5-4b42-b275-6e1aeab2b338" />
<img width="1250" height="600" alt="image" src="https://github.com/user-attachments/assets/6ca3019b-4d1f-43bd-aced-d95d6d424f5c" />
<img width="1000" height="600" alt="image" src="https://github.com/user-attachments/assets/21f6d0fa-5448-4334-a440-9663a3e6e831" />
<img width="1250" height="300" alt="image" src="https://github.com/user-attachments/assets/61de9297-f900-4cf8-b084-7ce6a9e4daf8" />
