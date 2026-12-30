export type ContactPayload = {
  name: string;
  email: string;
  projectType: string;
  message: string;
};

const projectLabels: Record<string, string> = {
  website: "Website",
  "ai-chatbot": "AI Chatbot",
  "social-media": "Social Media Setup",
  unsure: "Not sure yet",
};

function escape(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function nl2br(str: string) {
  return escape(str).replace(/\n/g, "<br />");
}

export function buildContactEmailHtml(payload: ContactPayload) {
  const { name, email, projectType, message } = payload;
  const label = projectLabels[projectType] ?? projectType;
  const sentAt = new Date().toLocaleString("en-US", {
    timeZone: "America/Chicago",
    dateStyle: "full",
    timeStyle: "short",
  });
  const recipient = encodeURIComponent(email).replace("%40", "@");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Project inquiry for Zeconic Web Solutions</title>
</head>
<body style="margin:0;background:#070E1B;font-family:Helvetica,Arial,sans-serif;color:#F5F8FD">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#070E1B">
    <tr><td align="center" style="padding:24px 16px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;table-layout:fixed;background:#101D2F">
        <tr><td style="padding:28px 24px;overflow-wrap:anywhere;word-break:break-word">
          <p style="margin:0;color:#C4D3E8;font-size:14px">Zeconic Web Solutions</p>
          <h1 style="margin:12px 0 20px;font-size:26px;line-height:1.2">${escape(label)} inquiry</h1>
          <p style="font-size:17px;line-height:1.5">${escape(name)}<br/>
            <a href="mailto:${recipient}" style="color:#A2CAFF">${escape(email)}</a>
          </p>
          <p style="border-top:1px solid #304157;padding-top:20px;font-size:16px;line-height:1.6">${nl2br(message)}</p>
          <a href="mailto:${recipient}?subject=Re%3A%20your%20project%20inquiry" style="display:inline-block;background:#A2CAFF;color:#070E1B;padding:14px 20px;border-radius:6px;font-weight:600;text-decoration:none">Reply by email</a>
          <p style="margin:26px 0 0;color:#C4D3E8;font-size:14px;line-height:1.5">${escape(sentAt)} CT<br/>websolutions.zeconic.com</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export function buildContactEmailText(payload: ContactPayload) {
  const { name, email, projectType, message } = payload;
  const label = projectLabels[projectType] ?? projectType;
  return [
    "Zeconic Web Solutions",
    `${label} inquiry`,
    "",
    name,
    email,
    "",
    message,
    "",
    "Sent from websolutions.zeconic.com.",
  ].join("\n");
}
