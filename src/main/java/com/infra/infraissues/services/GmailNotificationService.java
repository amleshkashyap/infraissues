package com.infra.infraissues.services;

import com.google.api.client.auth.oauth2.Credential;
import com.google.api.client.extensions.java6.auth.oauth2.AuthorizationCodeInstalledApp;
import com.google.api.client.extensions.jetty.auth.oauth2.LocalServerReceiver;
import com.google.api.client.googleapis.auth.oauth2.GoogleAuthorizationCodeFlow;
import com.google.api.client.googleapis.auth.oauth2.GoogleClientSecrets;
import com.google.api.client.googleapis.javanet.GoogleNetHttpTransport;
import com.google.api.client.googleapis.json.GoogleJsonError;
import com.google.api.client.googleapis.json.GoogleJsonResponseException;
import com.google.api.client.http.javanet.NetHttpTransport;
import com.google.api.client.json.JsonFactory;
import com.google.api.client.json.gson.GsonFactory;
import com.google.api.client.util.store.FileDataStoreFactory;
import com.google.api.services.gmail.Gmail;
import com.google.api.services.gmail.GmailScopes;
import org.apache.commons.codec.binary.Base64;
import org.springframework.stereotype.Service;
import com.google.api.services.gmail.model.Message;
import javax.mail.MessagingException;
import javax.mail.Session;
import javax.mail.internet.InternetAddress;
import javax.mail.internet.MimeMessage;
import java.io.*;
import java.security.GeneralSecurityException;
import java.util.List;
import java.util.Properties;

@Service
public class GmailNotificationService {

    private static final List<String> SCOPES =
            List.of(GmailScopes.GMAIL_SEND);

    private static final JsonFactory JSON_FACTORY = GsonFactory.getDefaultInstance();

    private Credential authorize(NetHttpTransport transport) throws IOException, FileNotFoundException {
        try (InputStream in = getClass().getResourceAsStream("/credentials.json")) {
            if (in == null) {
                throw new FileNotFoundException("Missing /credentials.json");
            }

            GoogleClientSecrets clientSecrets =
                    GoogleClientSecrets.load(JSON_FACTORY, new InputStreamReader(in));

            GoogleAuthorizationCodeFlow flow =
                    new GoogleAuthorizationCodeFlow.Builder(
                            transport,
                            JSON_FACTORY,
                            clientSecrets,
                            SCOPES
                    )
                            .setDataStoreFactory(new FileDataStoreFactory(new File("tokens")))
                            .setAccessType("offline")
                            .build();

            LocalServerReceiver receiver =
                    new LocalServerReceiver.Builder().setPort(8888).build();

            return new AuthorizationCodeInstalledApp(flow, receiver)
                    .authorize("sender-mailbox");
        }
    }

    public Message sendEmail(String fromEmailAddress,
                                    String toEmailAddress)
            throws MessagingException, IOException, GeneralSecurityException {
        NetHttpTransport transport = GoogleNetHttpTransport.newTrustedTransport();
        Credential credentials = authorize(transport);

        Gmail gmail = new Gmail.Builder(transport, JSON_FACTORY, credentials)
                .setApplicationName("FixDevice")
                .build();
        String messageSubject = "An Issue Has Been Assigned";
        String bodyText = "You're receiving this email because an issue has been assigned to you by the admin";

        Properties props = new Properties();
        Session session = Session.getDefaultInstance(props, null);
        MimeMessage email = new MimeMessage(session);
        email.setFrom(new InternetAddress(fromEmailAddress));
        email.addRecipient(javax.mail.Message.RecipientType.TO,
                new InternetAddress(toEmailAddress));
        email.setSubject(messageSubject);
        email.setText(bodyText);

        // Encode and wrap the MIME message into a gmail message
        ByteArrayOutputStream buffer = new ByteArrayOutputStream();
        email.writeTo(buffer);
        byte[] rawMessageBytes = buffer.toByteArray();
        String encodedEmail = Base64.encodeBase64URLSafeString(rawMessageBytes);
        Message message = new Message();
        message.setRaw(encodedEmail);

        try {
            // Create send message
            message = gmail.users().messages().send("me", message).execute();
            System.out.println("Message id: " + message.getId());
            System.out.println(message.toPrettyString());
            return message;
        } catch (GoogleJsonResponseException e) {
            GoogleJsonError error = e.getDetails();
            if (error.getCode() == 403) {
                System.err.println("Unable to send message: " + e.getDetails());
            } else {
                throw e;
            }
        }
        return null;
    }

    public static void main(String[] args) {
        String fromEmail = "kashyapamlesh@gmail.com";
        String toEmail = "kashyapamlesh@gmail.com";
        GmailNotificationService service = new GmailNotificationService();
        try {
            Message resp = service.sendEmail(fromEmail, toEmail);
            System.out.println(resp);
        } catch (MessagingException | IOException | GeneralSecurityException ex) {
            System.out.println(ex.getMessage());
        }
    }
}
