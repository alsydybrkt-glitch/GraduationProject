import type { Vulnerability } from "@/features/vulnerabilities/types/vulnerability.types";

/** Demo data carried over from the prototype. */
export const MOCK_VULNERABILITIES: Vulnerability[] = [
  {
    id: "VUL-1001",
    type: "SQL_INJECTION",
    severity: "Critical",
    cvss: 9.8,
    cwe: "CWE-89",
    owasp: "A03:2021",
    icon: "shield",
    method: "GET",
    path: "/api/products?id=1",
    injectedRequest: "GET /api/products?id=1' OR '1'='1\nHost: example.com\nAccept: application/json",
    responseExcerpt: '{\n  "success": true,\n  "data": [\n    { "id": 1, "name": "Phone" },\n    { "id": 2, "name": "Laptop" },\n    ...\n  ]\n}',
    references: [
      {
        title: "OWASP: SQL Injection",
        url: "https://owasp.org/www-community/attacks/SQL_Injection",
      },
      {
        title: "CWE-89: Improper Neutralization of Special Elements used in an SQL Command",
        url: "https://cwe.mitre.org/data/definitions/89.html",
      },
      {
        title: "Mitigation Cheat Sheet",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html",
      },
    ],
  },
  {
    id: "VUL-1002",
    type: "XSS",
    severity: "Critical",
    cvss: 9,
    cwe: "CWE-79",
    owasp: "A03:2021",
    icon: "code",
    method: "POST",
    path: "/api/comments",
    injectedRequest: 'POST /api/comments\nHost: example.com\nContent-Type: application/json\n\n{ "body": "<script>alert(1)</script>" }',
    responseExcerpt: 'HTTP/1.1 201 Created\n{ "id": 88, "body": "<script>alert(1)</script>" }',
    references: [
      {
        title: "OWASP: Cross Site Scripting",
        url: "https://owasp.org/www-community/attacks/xss/",
      },
      {
        title: "CWE-79",
        url: "https://cwe.mitre.org/data/definitions/79.html",
      },
    ],
  },
  {
    id: "VUL-1003",
    type: "SECURITY_MISCONFIGURATION",
    severity: "High",
    cvss: 7.5,
    cwe: "CWE-16",
    owasp: "A05:2021",
    icon: "gear",
    method: "GET",
    path: "/server-status",
    injectedRequest: "GET /server-status\nHost: example.com",
    responseExcerpt: "HTTP/1.1 200 OK\nServer: Apache/2.4.29 (Ubuntu)\nCurrent Time: Monday, 20-Jan-2025 10:26:11",
    references: [
      {
        title: "OWASP A05:2021",
        url: "https://owasp.org/Top10/A05_2021-Security_Misconfiguration/",
      },
    ],
  },
  {
    id: "VUL-1004",
    type: "INSECURE_COOKIE",
    severity: "High",
    cvss: 7.1,
    cwe: "CWE-614",
    owasp: "A05:2021",
    icon: "cookie",
    method: "GET",
    path: "/login",
    injectedRequest: "GET /login\nHost: example.com",
    responseExcerpt: "HTTP/1.1 200 OK\nSet-Cookie: sid=9f3a1c; Path=/",
    references: [
      {
        title: "OWASP: Secure Cookie Attribute",
        url: "https://owasp.org/www-community/controls/SecureCookieAttribute",
      },
    ],
  },
  {
    id: "VUL-1005",
    type: "DIRECTORY_LISTING",
    severity: "Medium",
    cvss: 5.3,
    cwe: "CWE-548",
    owasp: "A05:2021",
    icon: "folder",
    method: "GET",
    path: "/uploads/",
    injectedRequest: "GET /uploads/\nHost: example.com",
    responseExcerpt: "HTTP/1.1 200 OK\n<title>Index of /uploads</title>",
    references: [
      {
        title: "CWE-548",
        url: "https://cwe.mitre.org/data/definitions/548.html",
      },
    ],
  },
  {
    id: "VUL-1006",
    type: "SENSITIVE_FILE_EXPOSURE",
    severity: "Medium",
    cvss: 5.9,
    cwe: "CWE-538",
    owasp: "A05:2021",
    icon: "file",
    method: "GET",
    path: "/.env.bak",
    injectedRequest: "GET /.env.bak\nHost: example.com",
    responseExcerpt: "HTTP/1.1 200 OK\nDB_HOST=10.0.0.5\nDB_USER=app\nDB_PASS=••••••••",
    references: [
      {
        title: "CWE-538",
        url: "https://cwe.mitre.org/data/definitions/538.html",
      },
    ],
  },
];
