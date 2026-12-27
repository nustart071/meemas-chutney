/**
 * Sends each customer a confirmation email when an order reaches the
 * "Meema's Chutney website orders" form. This lives in that form's Apps Script
 * project; the copy in GitHub is for safekeeping.
 *
 * To turn it on: choose "setup" in the toolbar, press Run and approve the access.
 *
 * @OnlyCurrentDoc
 */
const SITE = 'https://nustart071.github.io/meemas-chutney/';

function setup() {
  ScriptApp.getProjectTriggers()
    .filter((trigger) => trigger.getHandlerFunction() === 'onOrder')
    .forEach((trigger) => ScriptApp.deleteTrigger(trigger));
  ScriptApp.newTrigger('onOrder').forForm(FormApp.getActiveForm()).onFormSubmit().create();
}

function onOrder(e) {
  const answers = {};
  e.response.getItemResponses().forEach((item) => {
    answers[item.getItem().getTitle()] = String(item.getResponse()).trim();
  });
  const to = (answers['Email'] || '').replace(/^'/, '');
  // One plain address only, so an order can't be used to email a list of people.
  if (!/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(to)) return;
  const items = parseOrder(answers['Order']);
  if (!items.length) return;
  const email = buildEmail(firstName(answers['Name']), items);
  MailApp.sendEmail({ to, subject: email.subject, body: email.text, htmlBody: email.html, name: "Meema's Chutney" });
}

// "Tomato x 2, Coconut x 1" becomes a list. Anything else is dropped.
function parseOrder(order) {
  return String(order || '').split(',').slice(0, 12).map((part) => {
    const match = part.trim().match(/^([A-Za-z][A-Za-z ]{0,30}) x (\d{1,2})$/);
    return match && Number(match[2]) > 0 ? { name: match[1], quantity: Number(match[2]) } : null;
  }).filter(Boolean);
}

// Only a short, letters-only name is repeated back, so nobody can put links in our emails.
function firstName(name) {
  const first = String(name || '').trim().split(/\s+/)[0];
  return /^[\p{L}\p{M}'’-]{1,30}$/u.test(first) ? first : '';
}

function buildEmail(name, items) {
  const escape = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const hello = name ? `Thank you, ${name}!` : 'Thank you!';
  const total = items.reduce((sum, item) => sum + item.quantity, 0);
  const bottles = `${total} ${total === 1 ? 'bottle' : 'bottles'}`;
  const colors = { Tomato: '#c4241a', Coconut: '#0b7468', Tamarind: '#5a1f16' };
  const serif = "Shrikhand,Georgia,'Times New Roman',serif";
  const sans = "Mukta,'Segoe UI',Helvetica,Arial,sans-serif";

  const rows = items.map((item) => `
          <tr>
            <td width="34" style="padding:12px 0;border-bottom:1px solid #ecdcc0;"><div style="width:20px;height:26px;border-radius:6px;background:${colors[item.name] || '#b3124f'};font-size:0;line-height:0;">&nbsp;</div></td>
            <td style="padding:12px 0;border-bottom:1px solid #ecdcc0;font:600 18px/1.3 ${sans};color:#1e1a4d;">${escape(item.name)} chutney</td>
            <td align="right" style="padding:12px 0;border-bottom:1px solid #ecdcc0;font:600 18px/1.3 ${sans};color:#1e1a4d;">&times; ${item.quantity}</td>
          </tr>`).join('');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width">
  <meta name="color-scheme" content="light">
  <title>Your Meema's Chutney order</title>
</head>
<body style="margin:0;padding:0;background:#ffe3a3;">
  <div style="display:none;max-height:0;overflow:hidden;">We have your request for ${bottles}. We'll reach out when it's ready.</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffe3a3;">
    <tr><td align="center" style="padding:24px 12px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:18px;overflow:hidden;">
        <tr><td style="background:#ffb81c;"><a href="${SITE}"><img src="${SITE}share.png" width="600" alt="Meema's Chutney" style="display:block;width:100%;height:auto;border:0;font:36px/2 ${serif};color:#1e1a4d;text-align:center;"></a></td></tr>
        <tr><td style="padding:28px 30px 8px;">
          <img src="${SITE}logo.png" width="96" height="96" alt="" style="display:block;width:96px;height:96px;border:0;margin:0 0 16px;">
          <h1 style="margin:0 0 12px;font:400 34px/1.15 ${serif};color:#1e1a4d;">${escape(hello)}</h1>
          <p style="margin:0;font:400 17px/1.6 ${sans};color:#1e1a4d;">We've got your order request, and we're looking forward to getting it to you.</p>
        </td></tr>
        <tr><td style="padding:20px 30px 0;">
          <h2 style="margin:0 0 4px;font:600 20px/1.3 ${sans};color:#b3124f;">What you asked for</h2>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}
          </table>
        </td></tr>
        <tr><td style="padding:28px 30px 8px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0b6a74;border-radius:14px;">
            <tr><td style="padding:22px 24px;">
              <h2 style="margin:0 0 8px;font:600 20px/1.3 ${sans};color:#ffd23f;">What happens next</h2>
              <p style="margin:0;font:400 17px/1.6 ${sans};color:#ffffff;">We'll reach out when your order is ready to arrange pickup or delivery. There's nothing to pay now, and we'll confirm the price with you first.</p>
            </td></tr>
          </table>
        </td></tr>
        <tr><td style="padding:18px 30px 34px;">
          <p style="margin:0;font:400 16px/1.6 ${sans};color:#1e1a4d;">Need to change something, or have a food allergy? Just reply to this email.</p>
        </td></tr>
        <tr><td style="background:#1e1a4d;border-top:6px solid #c4241a;padding:24px 30px;" align="center">
          <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto 12px;"><tr>
            <td style="padding-right:12px;"><img src="${SITE}logo.png" width="64" height="64" alt="" style="display:block;width:64px;height:64px;border:0;"></td>
            <td style="font:400 24px/1.2 ${serif};color:#ffb81c;">Meema's Chutney</td>
          </tr></table>
          <p style="margin:0;font:400 14px/1.5 ${sans};color:#fff3e0;">You got this email because this address was used to order at<br><a href="${SITE}" style="color:#ffd23f;">our website</a>. If that wasn't you, you can ignore it.</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  const text = [
    hello, '',
    "We've got your order request:",
    ...items.map((item) => `- ${item.name} chutney x ${item.quantity}`), '',
    "We'll reach out when your order is ready to arrange pickup or delivery. There's nothing to pay now, and we'll confirm the price with you first.", '',
    'Need to change something, or have a food allergy? Just reply to this email.', '',
    "Meema's Chutney", SITE,
  ].join('\n');

  return { subject: "We've got your Meema's Chutney order", html, text };
}
