export const topics = [
  {
    id: "sqli", short: "SQLi", cardTitle: "SQL Injection", cardLine: "Attacks the database", icon: "💉", color: "#2f6df6",
    title: "SQL Injection",
    line: "Typing database commands into a normal form box so the database obeys them.",
    analogy: "A waiter writes your order exactly as you say it. You say, “One tea, and also give me the cash box.” A careless waiter sends the whole sentence to the kitchen.",
    steps: [
      "A login page asks for a username and password.",
      "The site glues your text straight into a database query.",
      "Clever text changes the query itself, so the database runs the attacker’s command."
    ],
    demoTitle: "Safe demo: login bypass",
    demo: [
      ["Vulnerable code (strings joined together):", `$query = "SELECT * FROM users
 WHERE username = '$username'
 AND password = '$password'";`],
      ["In a safe test lab, type this as the username:", `' OR '1'='1`],
      ["The query becomes:", `SELECT * FROM users
WHERE username = '' OR '1'='1'
AND password = '...';`]
    ],
    demoNote: "'1'='1' is always true, so the first user (often admin) is returned. No password needed.",
    fixes: [
      ["Prepared statements.", "Keep SQL and user data separate, so input is only ever plain text."],
      ["Input validation.", "Accept only the expected format, like digits only for a phone number."],
      ["Least privilege.", "Give the database account only the permissions it needs."]
    ],
    remember: "Never build a query by joining strings.",
    hits: "The database", why: "Input joined into SQL queries", defense: "Prepared statements"
  },
  {
    id: "xss", short: "XSS", cardTitle: "XSS", cardLine: "Attacks the browser", icon: "📜", color: "#e8820c",
    title: "Cross-Site Scripting (XSS)",
    line: "Planting harmful JavaScript in a trusted site so it runs in other people’s browsers.",
    analogy: "Someone sticks a fake notice on the college notice board. Everyone trusts it because it’s on the official board.",
    steps: [
      "The site shows user input back on a page without cleaning it.",
      "An attacker enters a script instead of normal text.",
      "Visitors’ browsers think the script is from the trusted site and run it."
    ],
    kinds: [
      ["Stored XSS:", "the script is saved in the database (a comment or profile) and hits everyone who views it."],
      ["Reflected XSS:", "the script hides in a crafted link and bounces back in a search result or error."]
    ],
    demoTitle: "Safe demo: the alert box test",
    demo: [
      ["A blog prints comments without filtering:", `<div class="comment">
 User wrote: <?php echo $_GET['comment']; ?>
</div>`],
      ["Testers try a harmless script:", `<script>alert('XSS Vulnerability Test');</script>`]
    ],
    demoNote: "A pop-up instead of raw text means scripts can run there. A real attacker could read page data or redirect the visitor.",
    fixes: [
      ["Output encoding.", "Turn < and > into &lt; and &gt; so they show as text."],
      ["Content Security Policy (CSP).", "A server rule telling the browser which script sources to trust."],
      ["Sanitization.", "Use trusted libraries like DOMPurify to strip dangerous tags."]
    ],
    remember: "Treat user text as text, never as code.",
    hits: "The visitor’s browser", why: "Input shown as runnable HTML/JS", defense: "Output encoding and CSP"
  },
  {
    id: "csrf", short: "CSRF", cardTitle: "CSRF", cardLine: "Fakes your actions", icon: "🎭", color: "#8b4de0",
    title: "Cross-Site Request Forgery (CSRF)",
    line: "Tricking a logged-in user’s browser into sending an action they never meant to do.",
    analogy: "A stranger slips a pre-filled bank slip into your pile of papers. You sign without reading, and the bank accepts your real signature.",
    steps: [
      "You log in. Your browser sends your session cookie with every request to that site.",
      "In another tab you open a malicious page.",
      "That page quietly sends a request (change email, transfer money) to your real site, and your cookie goes along."
    ],
    demoTitle: "Safe demo: hidden form",
    demo: [
      ["A fake page on an untrusted site submits a hidden form by itself:", `<form action="https://example-portal.local/update-email" method="POST">
 <input type="hidden" name="new_email" value="attacker@example.com">
</form>
<script>document.forms[0].submit();</script>`]
    ],
    demoNote: "If the victim is logged in to example-portal.local, the browser adds their valid cookie and the email changes without asking.",
    fixes: [
      ["Anti-CSRF tokens.", "A secret random value in every form. Requests without it are rejected."],
      ["SameSite cookies.", "SameSite=Strict or Lax stops cookies being sent on cross-site requests."],
      ["Re-authentication.", "Ask for the password or an OTP before sensitive changes."]
    ],
    remember: "Browsers send cookies automatically, so the server must verify the request came from its own form.",
    hits: "Actions of a logged-in user", why: "Browser sends cookies automatically", defense: "Anti-CSRF tokens and SameSite"
  },
  {
    id: "session", short: "Session", cardTitle: "Session Hijacking", cardLine: "Steals your login", icon: "🎟️", color: "#0f9d74",
    title: "Session Hijacking",
    line: "Stealing someone’s “I’m logged in” ID and using it as your own.",
    analogy: "A cinema guard checks your ticket, not your face. If someone copies your ticket, they walk in as you.",
    steps: [
      "After login the server gives you a Session ID, usually in a cookie.",
      "The attacker steals or guesses that ID.",
      "The attacker uses it in their own browser, and the server can’t tell them apart from you."
    ],
    kinds: [
      ["Packet sniffing:", "reading unencrypted traffic on public Wi-Fi when a site uses HTTP, not HTTPS."],
      ["XSS:", "injected JavaScript reads document.cookie and sends it away."],
      ["Session fixation:", "tricking you into logging in with an ID the attacker already knows."]
    ],
    demoTitle: "Safe demo: cookie inspection (local lab)",
    demo: [["An unprotected session cookie:", `Set-Cookie: PHPSESSID=a8f5f167f44f4964e6c998dee827110c; Path=/`]],
    demoNote: "Copy this value into another browser (Developer Tools, Application, Cookies) and refresh. The server treats that browser as the logged-in user.",
    fixes: [
      ["HTTPS everywhere.", "Encrypts traffic so others on the same Wi-Fi can’t read session IDs."],
      ["HttpOnly and Secure flags.", "HttpOnly hides the cookie from JavaScript. Secure sends it only over HTTPS."],
      ["New ID at login.", "Issue a fresh Session ID after login and expire idle sessions."]
    ],
    remember: "Guard the session ID like a password.",
    hits: "The session ID", why: "Cookie exposed or stolen", defense: "HTTPS, HttpOnly, new ID at login"
  }
];

export const words = [
  ["Session", "The period you stay logged in to a site."],
  ["Cookie", "Small data the browser stores and sends back to the site."],
  ["Session ID", "A random code in a cookie meaning “this is that logged-in user”."],
  ["Query", "A question or command sent to a database."],
  ["HTTPS / TLS", "Encrypted HTTP, so others can’t read your traffic."],
  ["Token", "A secret value used to prove a request is genuine."],
  ["Sanitize / Encode", "Clean or convert risky characters so they are shown, not executed."]
];
