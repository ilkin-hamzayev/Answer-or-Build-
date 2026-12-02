export const questions = {
  1: {
    name: "Əsmər",
    q: "In a multi-threaded C or Java client-server application using TCP sockets, how can you prevent Information Disclosure and Denial of Service (DoS) attacks while maintaining secure communication and resource efficiency?",
    a: "To protect a multi-threaded client-server application against Information Disclosure, TLS 1.3 should be used to encrypt communication and prevent unauthorized access to transmitted data. Strong authentication and authorization mechanisms should also ensure that only trusted clients can access sensitive information. Error messages and logs should not expose confidential data. To prevent Denial of Service (DoS) attacks, the server should implement connection rate limiting, maximum concurrent connection limits, payload size restrictions, and read timeouts. Using bounded thread pools helps prevent excessive thread creation and resource exhaustion. Additionally, proper memory management, thread-safe operations, and efficient resource cleanup are essential to avoid memory leaks and race conditions."
  },
  2: {
    name: "Fatimə",
    q: "In a Java Spring Boot application, how can Spring Security prevent Broken Access Control (IDOR) and Authentication Failures using role-based authorization, secure password hashing, JWT authentication, and brute-force protection?",
    a: "To prevent Broken Access Control, Spring Security should enforce role-based and resource-level authorization using @PreAuthorize and security configurations. This ensures that users can only access resources they are authorized to view or modify, preventing IDOR vulnerabilities. To prevent Authentication Failures, passwords should be securely hashed using BCryptPasswordEncoder or Argon2PasswordEncoder. JWT authentication can be used to manage stateless sessions, while rate limiting and temporary account lockouts help protect against brute-force attacks. Sensitive authentication information should never be exposed in logs or error messages."
  },
  3: {
    name: "Hüseyn",
    q: "How does the Seal Programming Language handle security when executing scripts? Explain its existing security mechanisms, including memory safety, access control, and execution restrictions. If any of these protections are missing or insufficient, what improvements would you introduce to make Seal safer?",
    a: "A proper answer should begin by examining Seal's source code and identifying how it currently handles memory management, script execution, and access to system resources. Since Seal is written in C, memory safety is particularly important. The interpreter should validate inputs, check buffer and stack boundaries, and manage memory carefully to prevent memory corruption. Access to sensitive system resources should be restricted through a permission-based mechanism, ensuring that scripts cannot perform unauthorized file, network, or system operations. Execution limits should also be introduced to prevent infinite loops, excessive recursion, and resource exhaustion. If these protections are not already implemented, they should be added as a dedicated security layer. The goal is to ensure that untrusted scripts cannot compromise the host application or its resources."
  },
  4: {
    name: "Nurəddin",
    q: "In a multi-tenant e-commerce application built with Node.js, Express, tRPC, and PostgreSQL, how would you design the backend security architecture to prevent cross-tenant data leakage, IDOR vulnerabilities, unauthorized operations, and race conditions during concurrent transactions?",
    a: "A secure multi-tenant architecture should enforce tenant isolation at both the application and database levels. Every authenticated request must be associated with a verified tenant, and database queries should ensure that users can only access resources belonging to their tenant. Role-based and resource-level authorization should prevent IDOR vulnerabilities and unauthorized operations. PostgreSQL Row-Level Security (RLS) can provide an additional layer of database isolation. Input validation and parameterized queries should be used to prevent SQL injection. Database transactions and appropriate locking mechanisms should ensure data consistency during concurrent operations, such as multiple customers purchasing the same product. Rate limiting, secure JWT validation, and proper error handling should further protect the application."
  },
  5: {
    name: "Validə",
    q: "How would you design a secure and scalable ML inference API to protect against Denial of Service (DoS), resource exhaustion, and malicious inputs while maintaining low latency and high throughput?",
    a: "A secure ML inference API should implement rate limiting, request size restrictions, and input validation to prevent excessive or malicious requests. Redis can be used to manage distributed rate limits across multiple API instances. Request timeouts, bounded queues, and concurrency limits help prevent resource exhaustion and ensure that the inference service remains responsive. Additionally, authentication and authorization should restrict access to the API, while monitoring CPU, memory, request latency, and inference throughput helps identify abnormal traffic patterns. Model input validation and controlled resource allocation are also essential to maintain service reliability."
  },
  6: {
    name: "Ümid",
    q: "How would you secure the software supply chain of a modern application against vulnerable dependencies, leaked secrets, malicious code, and compromised build processes? Explain how SAST, SCA, secret scanning, SBOM generation, and CI/CD security gates work together to enforce a secure development lifecycle.",
    a: "A secure software supply chain requires multiple security checks throughout the development lifecycle. SAST tools analyze source code for vulnerabilities, while Software Composition Analysis (SCA) identifies known vulnerabilities in third-party dependencies. Secret scanning detects exposed credentials and API keys before they reach production. SBOM (Software Bill of Materials) provides an inventory of the application's dependencies and their versions, helping developers track vulnerable components. CI/CD security gates should automatically block builds when critical security policies are violated. Build environments should also use restricted permissions, protected secrets, and trusted dependencies to reduce the risk of compromised build processes."
  },
  7: {
    name: "Aytən",
    q: "What is the difference between DOM-based and Stored Cross-Site Scripting (XSS), and how do textContent, DOMPurify, and Content Security Policy (CSP) protect against script execution in modern web applications?",
    a: "Stored XSS occurs when malicious scripts are permanently saved on the target server (such as in a database or comment section) and served to other users, whereas DOM-based XSS happens entirely on the client side when JavaScript unsafely writes untrusted input into the DOM. Using innerHTML directly parses and executes injected HTML or script tags, whereas textContent treats input strictly as plain text, neutralizing any executable markup. When rich HTML rendering is required, sanitizing the input with a library like DOMPurify strips out dangerous tags and event handlers before rendering. To add defense-in-depth, a strict Content Security Policy (CSP) header restricts which script sources the browser is allowed to execute, blocking inline scripts and unauthorized external domains even if an injection flaw exists."
  },
  8: {
    name: "Mirəli",
    q: "How does Cross-Site Request Forgery (CSRF) exploit authenticated browser sessions, and how do SameSite cookie attributes work alongside anti-CSRF tokens to prevent unauthorized state-changing requests?",
    a: "Cross-Site Request Forgery tricks an authenticated user's browser into sending an unintended state-changing request (such as transferring funds or changing an email address) to a trusted web application. Because browsers automatically attach session cookies to outgoing requests, the target server cannot distinguish between a legitimate user action and a forged cross-site request without additional verification. Setting the SameSite=Strict or SameSite=Lax attribute on session cookies prevents browsers from sending cookies along with cross-origin requests. Combining this with cryptographically random, per-session anti-CSRF tokens—verified by the server on every POST, PUT, or DELETE request—ensures that only requests originating from the application's own interface are accepted."
  },
  9: {
    name: "Murad Səmədzadə",
    q: "Why is storing JSON Web Tokens (JWTs) or sensitive user data in browser localStorage considered a security risk, and what is a safer token storage architecture for Single Page Applications (SPAs)?",
    a: "Browser localStorage is accessible to any JavaScript code running on the same origin. If an application suffers from even a minor Cross-Site Scripting (XSS) vulnerability or includes a compromised third-party script, an attacker can easily read localStorage and exfiltrate long-lived authentication tokens, leading to full account takeover. A more secure SPA architecture keeps short-lived access tokens strictly in JavaScript memory (variables or closures) while storing long-lived refresh tokens inside HttpOnly, Secure, and SameSite=Strict cookies. Because HttpOnly cookies cannot be accessed via document.cookie, malicious scripts cannot steal the refresh token, limiting the window of exposure."
  },
  10: {
    name: "Murad Alıyev",
    q: "What is an Insecure Direct Object Reference (IDOR) vulnerability under OWASP Broken Access Control, and how do you enforce proper object-level authorization in a REST API?",
    a: "An IDOR vulnerability occurs when an application exposes a direct reference to an internal object—such as a database primary key, file name, or account ID—in a URL or request parameter without verifying whether the authenticated user is authorized to access that specific resource. An attacker can simply increment or swap the identifier to read or modify another user's private data. Preventing IDOR requires enforcing object-level ownership checks on the server side for every single request, rather than relying on hidden UI elements or client-side validation. Database queries should explicitly scope resource lookups to the authenticated user's ID (extracted from a verified session or JWT), and applications can also replace sequential integer IDs with non-guessable UUIDs as an additional layer of defense."
  },
  11: {
    name: "Murad Əliyev",
    q: "How does SQL Injection (SQLi) manipulate backend database queries, and why do Prepared Statements (Parameterized Queries) effectively neutralize this vulnerability?",
    a: "SQL Injection occurs when untrusted user input is directly concatenated into a raw SQL query string, allowing an attacker to inject SQL syntax that alters the structure and logic of the original command. This can enable attackers to bypass authentication, extract entire database tables, or modify and delete records. Prepared Statements neutralize SQL injection by separating the SQL query structure from the user-supplied data. The database engine compiles and optimizes the query template first, treating the bound parameters strictly as literal data values rather than executable SQL commands—meaning even malicious characters like quotes or semicolons cannot alter the query's execution path."
  },
  12: {
    name: "Əli",
    q: "How does a Server-Side Request Forgery (SSRF) attack exploit backend URL-fetching features, and what defense mechanisms are required to prevent unauthorized access to internal networks or cloud metadata services?",
    a: "Server-Side Request Forgery occurs when a web application fetches a remote resource—such as a webhook, profile avatar, or link preview—using a user-supplied URL without proper validation. Because the request originates from the server itself, an attacker can point the URL to internal infrastructure, loopback addresses (127.0.0.1), or cloud metadata endpoints (169.254.169.254) that are otherwise unreachable from the public internet. Mitigating SSRF requires strict domain allowlisting whenever possible, or resolving the target hostname and validating the resulting IP address against private, loopback, and link-local IP ranges before opening a connection. Applications must also disable automatic HTTP redirects (which could bypass initial URL checks) and restrict outbound requests to only http and https schemes."
  },
  13: {
    name: "Cemre",
    q: "In a microservices architecture, how do Mutual TLS (mTLS) and service-level token verification prevent Spoofing and Tampering in internal service-to-service communication?",
    a: "In traditional TLS, only the client verifies the server's identity, leaving internal services vulnerable to spoofed requests if an attacker gains access to the internal network. Mutual TLS (mTLS) requires both the calling service and the receiving service to present and validate X.509 certificates signed by a trusted internal Certificate Authority, cryptographically proving each service's identity before any data is exchanged. In addition to encrypting the transport channel against tampering and eavesdropping, pairing mTLS with short-lived, scoped service tokens (such as JWTs carrying specific service claims) enforces fine-grained authorization. Even if a service is compromised, it can only invoke the specific downstream endpoints explicitly permitted by its token claims."
  },
  14: {
    name: "Sıla",
    q: "How do alg: none signature-bypass attacks and weak signing secrets compromise JSON Web Tokens (JWTs), and what validation rules must a backend enforce when verifying tokens?",
    a: "An alg: none attack exploits improperly configured JWT libraries that trust the algorithm specified inside the token's unverified header. An attacker can modify the token payload (for example, changing a role to admin), set the header's alg field to none, strip the signature, and trick the server into accepting the forged token without cryptographic verification. Similarly, weak HMAC secrets allow attackers to crack the signing key offline via brute-force dictionaries. To prevent these flaws, the server must explicitly hardcode the expected cryptographic algorithm (such as HS256 or RS256) during verification and ignore whatever algorithm is declared in the token header. Secrets must be high-entropy cryptographically random keys stored outside source code, and the backend must strictly validate standard claims including expiration (exp), issuer (iss), and audience (aud)."
  },
  15: {
    name: "Məhəmməd",
    q: "According to SAFECode secure design principles, why is hardcoding database credentials or API keys in source code or Git repositories dangerous, and how should secrets be managed across development and production environments?",
    a: "Hardcoding credentials or API keys in source code exposes sensitive secrets to anyone with read access to the repository, and once committed to Git, those secrets remain permanently embedded in the commit history even if deleted in a later commit. Attackers routinely scan public and leaked repositories for exposed credentials to gain immediate access to databases, cloud accounts, and third-party APIs. SAFECode principles require separating configuration and secrets completely from application code. Secrets should be injected at runtime via environment variables or retrieved dynamically from a dedicated secrets manager (such as HashiCorp Vault or cloud KMS) with strict least-privilege access policies, short-lived credentials, and automated pre-commit scanning to block accidental commits."
  },
  16: {
    name: "Elçin",
    q: "Why does deserializing untrusted Python machine learning models with pickle.loads() create a critical OWASP A08 (Software & Data Integrity Failures) vulnerability, and what safer formats and verification practices should be used instead?",
    a: "Python's pickle module is not a safe data serialization format; during deserialization, it can execute arbitrary Python code embedded within the byte stream via the reduce method. If an attacker tampers with a model file or supplies a malicious .pkl artifact, loading it with pickle.loads() immediately triggers Remote Code Execution (RCE) on the host machine. To eliminate this risk, ML pipelines should replace pickle with safe, non-executable serialization formats such as ONNX, Safetensors, or strict JSON/schema-validated weights. Furthermore, before loading any model into production, the pipeline should verify its cryptographic integrity using an HMAC signature or SHA-256 checksum against a trusted model registry."
  },
  17: {
    name: "Seymur",
    q: "What security and privacy risks arise from Logging Failures (OWASP A09) in data engineering pipelines, and how should Personally Identifiable Information (PII) be sanitized before storage or model training?",
    a: "Data pipelines often log raw request payloads, stack traces, or record samples during ingestion and debugging. If logs contain unmasked Personally Identifiable Information (PII)—such as names, national ID numbers, emails, or financial records—anyone with access to log aggregators gains unauthorized access to sensitive user data, violating privacy regulations and creating severe Information Disclosure risks. To protect user privacy, pipelines must implement automated PII detection and sanitization before data reaches logs or training datasets. Direct identifiers should be stripped or masked, while fields needed for record linkage should undergo salted cryptographic pseudonymization (such as HMAC-SHA256) so analysts can correlate records without exposing real identities."
  },
  18: {
    name: "Tamam",
    q: "How do third-party library vulnerabilities (OWASP A03: Software Supply Chain Failures) threaten Python Data Science environments, and how do Software Composition Analysis (SCA) and SBOMs mitigate these risks?",
    a: "Data Science projects rely heavily on deep dependency trees across numerical, visualization, and machine learning packages. Installing unpinned packages or compromised dependencies from public registries can introduce known CVEs, typosquatted malicious packages, or vulnerable native C extensions directly into training and production environments. Software Composition Analysis (SCA) tools scan dependency lockfiles against vulnerability databases to identify and flag outdated or compromised packages before deployment. Generating a Software Bill of Materials (SBOM) provides a complete, machine-readable inventory of every library and transitive dependency in the environment, enabling rapid impact assessment whenever a new zero-day vulnerability is disclosed."
  },
  19: {
    name: "Amin",
    q: "What vulnerabilities, such as XML External Entity (XXE) injection, decompression bombs, or path traversal, can occur when ingesting untrusted CSV, Excel, or XML files, and how should a file parser harden against them?",
    a: "Ingesting untrusted files without strict controls exposes applications to several parser-level attacks. XML-based formats (including .xlsx spreadsheets) can trigger XXE attacks if external entity resolution is enabled, allowing attackers to read local server files or perform SSRF. Similarly, oversized compressed archives (zip bombs) can exhaust server memory, while unsanitized filenames can lead to path traversal (../) overwrites. A secure file ingestion engine must disable external entity resolution (using libraries like defusedxml), enforce strict file size and decompression ratio limits before full parsing, validate MIME types via magic bytes rather than file extensions, and sanitize filenames using path canonicalization inside an isolated temporary directory."
  },
  20: {
    name: "İslam",
    q: "Why does trusting client-side game state create an OWASP A06 (Insecure Design) vulnerability in multiplayer games, and how does an authoritative server architecture prevent cheating and state tampering?",
    a: "In multiplayer games, any logic or state stored on the client—such as player coordinates, health, inventory, or movement speed—can be inspected and modified by players using memory editors or packet manipulators. Trusting client-reported state updates allows cheaters to teleport, duplicate items, or execute impossible actions, breaking game integrity for all players. An authoritative server architecture resolves this flaw by treating the client strictly as an input transmitter and renderer. The client sends only raw player inputs (such as movement keys or action triggers), while the server independently validates movement physics, cooldowns, and inventory transactions, signs critical payloads with HMAC-SHA256, and enforces rate limits to prevent packet flooding."
  },
  21: {
    name: "Telman",
    q: "How can a Command Injection (OWASP A05) vulnerability occur when a web dashboard executes system commands to read hardware metrics, and why must exec() be replaced with parameterized process execution?",
    a: "Command Injection occurs when a web backend passes unsanitized user input into a shell execution function like exec() or os.system(). Because these functions invoke an underlying system shell (/bin/sh or cmd.exe), an attacker can inject shell metacharacters (such as semicolons, &&, or pipes) to append arbitrary operating system commands that run with the web server's privileges. To prevent Command Injection, applications must avoid invoking a shell altogether and instead use APIs like execFile() or subprocess.run(..., shell=False) that pass the executable path and its arguments as an explicit array. Combined with strict input allowlisting and running the service under a least-privilege OS user, arguments are treated strictly as literal parameters rather than shell syntax."
  },
  22: {
    name: "Zaur",
    q: "What security risks—such as memory exhaustion DoS or malicious script execution—can arise when users upload and render untrusted 3D model files (GLTF/OBJ) in a WebGL viewer, and how do you secure the upload and rendering pipeline?",
    a: "Untrusted 3D model files can contain malformed geometry buffers, millions of excessive polygons, or oversized embedded textures designed to trigger browser tab crashes and memory exhaustion (Denial of Service) on the client's GPU. Furthermore, improperly sanitized metadata or external URI references inside GLTF files can lead to Cross-Site Scripting (XSS) or unauthorized external network requests. Securing a 3D asset pipeline requires validating file headers, enforcing strict file size and polygon/vertex count limits on the backend before storage, stripping external URI references inside GLTF JSON descriptors, and serving assets via isolated cloud storage with strict Content-Type headers (model/gltf-binary) and pre-signed upload URLs."
  },
  23: {
    name: "Pünar",
    q: "Why does storing sensitive tokens or credentials in plain SharedPreferences (Android) or UserDefaults (iOS) violate OWASP Mobile security standards, and how do hardware-backed keystores and certificate pinning protect mobile apps?",
    a: "Standard SharedPreferences and UserDefaults store data as unencrypted XML or plist files inside the application's sandbox directory. On a rooted or jailbroken device—or via unauthorized device backups and debugging tools—an attacker can directly read these files and extract session tokens, API keys, or user credentials. Mobile applications must instead store sensitive data using hardware-backed cryptographic storage—such as EncryptedSharedPreferences backed by the Android Keystore or the iOS Keychain—requiring biometric or device-passcode authentication for key access. Combining secure storage with TLS Certificate Pinning ensures the app only communicates with its legitimate backend server, blocking Man-in-the-Middle (MitM) interception on untrusted networks."
  },
  24: {
    name: "",
    q: "How do HTTPS and TLS 1.3 protect network communication against Eavesdropping and Man-in-the-Middle (MitM) attacks, and how does End-to-End Encryption (E2EE) extend privacy even when the server is untrusted?",
    a: "TLS 1.3 protects data in transit by authenticating the server via X.509 digital certificates and establishing ephemeral session keys using Diffie-Hellman key exchange (ECDHE), providing forward secrecy and symmetric AEAD encryption (such as AES-256-GCM) so network eavesdroppers cannot read or tamper with packets. However, standard TLS terminates at the server, meaning the server itself can still read the plaintext messages. End-to-End Encryption (E2EE) solves this by encrypting messages directly on the sender's device using the recipient's public key before transmission, ensuring the server acts purely as a zero-knowledge relay that cannot decrypt stored or routed messages."
  },
  25: {
    name: "Aliyə",
    q: "How can attackers extract sensitive information (Information Disclosure - STRIDE) from machine learning model outputs, and how do Differential Privacy and query rate limiting mitigate membership inference attacks?",
    a: "Even when raw training datasets are kept private, machine learning models can memorize individual training records and leak sensitive attributes through overly confident prediction scores or repeated model queries—a vulnerability known as a membership inference or model inversion attack. Differential Privacy mitigates this risk by injecting carefully calibrated statistical noise into gradients during training or into query responses, mathematically bounding how much any single individual's data can influence the model's output. Pairing differential privacy with strict query rate limiting and privacy budgets prevents attackers from averaging out the noise across thousands of repeated requests."
  },
  26: {
    name: "Nuray",
    q: "How are OWASP A09 (Security Logging and Monitoring Failures) mitigated in Security Operations Centers (SOCs), and what cryptographic techniques prevent attackers from altering or deleting audit logs (Log Tampering)?",
    a: "Logging and Monitoring Failures occur when critical security events—such as repeated failed logins, privilege escalations, or access control denials—are not recorded, lack sufficient context, or fail to trigger timely alerts. To mitigate this, applications must emit structured, centralized security logs enriched with timestamps, user identifiers, source IPs, and correlation IDs, connected to real-time alerting rules for anomalous behavior. To prevent attackers from covering their tracks via Log Tampering, logs should be shipped immediately to an append-only remote SIEM and protected with cryptographic hash chains (HMAC-SHA256), where each log entry signs the previous entry's hash so any modification or deletion breaks the chain and is immediately detected."
  },
  27: {
    name: "",
    q: "How does Time-based One-Time Password (TOTP) Multi-Factor Authentication (MFA) mitigate OWASP A07 (Identification and Authentication Failures), and what security controls must surround MFA enrollment and recovery?",
    a: "Password-only authentication is vulnerable to credential stuffing, phishing, and database leaks. Time-based One-Time Password (TOTP) MFA adds a second possession factor by combining a shared cryptographic secret key with the current Unix timestamp via HMAC-SHA1/SHA256 to generate short-lived 6-digit codes every 30 seconds, ensuring stolen passwords alone cannot compromise an account. To keep MFA secure, the shared secret must be encrypted at rest, verification endpoints must enforce strict rate limiting to prevent brute-forcing the 6-digit code window, and single-use cryptographic backup recovery codes must be hashed before storage in case the user loses their authenticator device."
  },
  28: {
    name: "",
    q: "How does storing user passwords with salted Argon2id or bcrypt hashes defend against Rainbow Table and GPU brute-force attacks compared to fast cryptographic hashes like SHA-256?",
    a: "Fast general-purpose hash functions like MD5 or SHA-256 are designed for speed, allowing modern GPUs to compute billions of hashes per second and crack leaked password databases rapidly, especially when unsalted hashes match precomputed Rainbow Tables. Adding a unique cryptographically random salt to every password before hashing ensures identical passwords produce completely different digests, rendering Rainbow Tables useless. Purpose-built password hashing algorithms like Argon2id and bcrypt further defeat brute-force attacks by introducing configurable computational work factors and memory-hardness requirements, intentionally slowing down each hash calculation so attackers cannot scale cracking attempts efficiently on parallel hardware."
  },
  29: {
    name: "",
    q: "How do Secure, HttpOnly, and SameSite cookie attributes work together to protect web session identifiers against Session Hijacking and Cross-Site Scripting (XSS) theft?",
    a: "Session cookies are the primary target of Session Hijacking attacks; if an attacker steals an active session identifier, they can impersonate the victim without needing their password. Setting the Secure attribute ensures the browser only transmits the cookie over encrypted HTTPS connections, preventing network sniffing over plain HTTP. Adding the HttpOnly flag blocks client-side JavaScript (document.cookie) from reading the cookie, protecting the session ID from exfiltration during XSS attacks, while SameSite=Strict restricts the cookie from being sent on cross-site requests, neutralizing CSRF vectors and tightening session boundaries."
  },
  30: {
    name: "",
    q: "What is the 'Shift-Left' security approach in the Secure Software Development Lifecycle (SSDLC), and how do Static Application Security Testing (SAST) tools enforce secure coding standards before deployment?",
    a: "The Shift-Left approach integrates security testing, threat modeling, and code review into the earliest stages of software development—while code is being written and committed—rather than waiting until post-deployment penetration testing. Catching vulnerabilities early dramatically reduces remediation costs and prevents insecure code from reaching production. Static Application Security Testing (SAST) tools support Shift-Left by automatically scanning source code, abstract syntax trees, and data-flow paths inside the developer's IDE or pull request pipeline to detect flaws like SQL injection, hardcoded secrets, and unsafe memory operations before the build is allowed to merge."
  }
};

export const projects = {
  1: { title: "Sentinel: Secure Distributed Systems Monitoring & Anomaly Detection Platform" },
  2: { title: "Enterprise Banking & Payment System with Spring Boot" },
  3: { title: "Secure Execution Layer for Seal Programming Language" },
  4: { title: "Secure Multi-Tenant SaaS E-commerce Engine" },
  5: { title: "SentinelML: High-Performance Secure ML Inference Platform" },
  6: { title: "RepoShield: Automated Software Supply Chain Security Platform" },
  7: { title: "XSSGuard: Interactive XSS & Token Theft Sandbox" },
  8: { title: "SessionShield: CSRF & Session Hijacking Defense Lab" },
  9: { title: "VaultSPA: Zero-LocalStorage Secure Frontend Architecture" },
  10: { title: "MedVault API: Zero-Trust Patient Records Service" },
  11: { title: "SQLi Escape Room: Interactive Query Hardening Challenge" },
  12: { title: "LinkShield: SSRF-Hardened URL Preview & Webhook Proxy" },
  13: { title: "ZeroMesh Gateway: mTLS Microservices Security Proxy" },
  14: { title: "TokenGuard: JWT Vulnerability Scanner & Hardened Auth Middleware" },
  15: { title: "SecretGate: Pre-Commit Leak Blocker & Encrypted Config Loader" },
  16: { title: "SafeModel: Secure ML Artifact Verification & Ingestion Pipeline" },
  17: { title: "PrivPipe: Automated PII Sanitizer & Privacy Audit Engine" },
  18: { title: "PySBOM Guard: Data Science Dependency & Supply Chain Auditor" },
  19: { title: "SafeIngest: Hardened Multi-Format Data Parser Engine" },
  20: { title: "AegisArena: Authoritative Multiplayer Anti-Cheat Game Server" },
  21: { title: "SysPulse: Command-Injection-Safe Hardware Telemetry Dashboard" },
  22: { title: "MeshVault: Sanitized 3D Model Viewer & Cloud Storage Portal" },
  23: { title: "PocketVault: Biometric Secure Storage & Pinning Mobile App" },
  24: { title: "CipherChat: Zero-Knowledge End-to-End Encrypted Web Messenger" },
  25: { title: "PrivPredict: Differentially Private ML Analytics API" },
  26: { title: "LogChain SIEM: Tamper-Proof Audit Log Aggregator & Alert Engine" },
  27: { title: "AuthFactor: TOTP 2FA Portal & Brute-Force Defense Engine" },
  28: { title: "ArgonVault: Salted Password Hashing & Breach-Check Auth Service" },
  29: { title: "CookieGuard: Hardened Session Store & Token Revocation Engine" },
  30: { title: "ShiftLeft Gate: Automated SAST & Pre-Merge Security Pipeline" }
};