package com.msme.creditsystem.controller;

import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {

    @GetMapping(value = "/", produces = MediaType.TEXT_HTML_VALUE)
    public String home() {
        return """
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>MSME Credit System Backend</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        background: #f8fafc;
                        color: #0f172a;
                        margin: 0;
                        padding: 40px 20px;
                    }
                    .card {
                        max-width: 760px;
                        margin: 0 auto;
                        background: white;
                        border-radius: 16px;
                        padding: 32px;
                        box-shadow: 0 20px 50px rgba(15, 23, 42, 0.08);
                    }
                    h1 {
                        margin-top: 0;
                        color: #0d226b;
                    }
                    code {
                        background: #e2e8f0;
                        padding: 2px 6px;
                        border-radius: 6px;
                    }
                    a {
                        color: #0d226b;
                        text-decoration: none;
                        font-weight: 600;
                    }
                    ul {
                        line-height: 1.8;
                    }
                </style>
            </head>
            <body>
                <div class="card">
                    <h1>MSME Credit Scoring Backend is running</h1>
                    <p>This port serves the Spring Boot backend API, not the React website UI.</p>
                    <ul>
                        <li>Frontend website: <a href="http://localhost:5173">http://localhost:5173</a></li>
                        <li>API base: <a href="/api/v1/admin/applications">/api/v1/admin/applications</a></li>
                        <li>H2 console: <a href="/h2-console">/h2-console</a></li>
                    </ul>
                    <p>If the frontend is not running yet, start it with <code>npm run dev</code> inside the <code>frontend</code> folder.</p>
                </div>
            </body>
            </html>
            """;
    }
}
