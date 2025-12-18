import { emailProvider } from "./email.ts";
import { resendClient } from "./resend.ts";
import { EmailUser, users } from "./user.ts";

const WAIT_MS = 2000;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function sendFixedIssueEmail(user: EmailUser) {
  const dashboardUrl = "https://www.beatflow.art/home";

  await resendClient.emails.send({
    from: "Beatflow <noreply@verify.beatflow.art>",
    to: user.email,
    subject: "We’ve fixed the song generation issue 🎵",
    html: emailProvider({ user, dashboardUrl }),
  });
}

export async function sendBulkFixedIssueEmails() {
  console.log(`Sending to ${users.length} users…`);

  for (const user of users) {
    try {
      console.log(`Sending to ${user.email}...`);
      await sendFixedIssueEmail(user);
      console.log(`✔ Sent to ${user.email}`);
    } catch (err) {
      console.error(`❌ Failed for ${user.email}`, err);
    }
    await delay(WAIT_MS);
  }

  console.log("All emails sent!");
}

sendBulkFixedIssueEmails();
