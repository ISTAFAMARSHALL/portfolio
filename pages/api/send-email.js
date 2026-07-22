import mailjet from 'node-mailjet';
async function sendEmail({ to, from, subject, text, html, publicKey, privateKey }) {
  const mj = mailjet.apiConnect(publicKey, privateKey);
  const request = mj
    .post("send", { version: 'v3.1' })
    .request({
      Messages: [
        {
          From: {
            Email: from,
            Name: 'Your Name'
          },
          To: [
            {
              Email: to,
              Name: 'Recipient Name'
            }
          ],
          Subject: subject,
          TextPart: text,
          HTMLPart: html
        }
      ]
    });

  try {
    const result = await request;
    console.log('Email sent:', result.body);
  } catch (error) {
    console.error('Error sending email:', error);
    if (error.response) {
      console.error('Error response body:', error.response.body);
    }
    throw error;
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Only POST requests are allowed.' });
  }

  const {
    name,
    email,
    message,
  } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'All fields are required. Please fill out the entire form.' });
  }

  const publicKey = process.env.MJ_APIKEY_PUBLIC;
  const privateKey = process.env.MJ_APIKEY_PRIVATE;

  if (!publicKey || !privateKey) {
    console.error('Mailjet environment variables are not configured.');
    return res.status(503).json({ message: 'The contact form is temporarily unavailable. Please email me directly instead.' });
  }

  try {
    await sendEmail({
      to: 'istafamarshall@me.com',
      from: 'istafamarshall@me.com',
      subject: 'Contact from your Portfolio',
      text: `${name} wants to connect. Email: ${email}. Message: ${message}`,
      html: `
        <h3>You received a request to connect!</h3>
        <p><strong>Full Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
      publicKey,
      privateKey,
    });

    return res.status(200).json({ message: 'Email sent successfully!' });
  } catch (error) {
    console.error('Error sending email:', error);
    return res.status(502).json({ message: 'Unable to send your message right now. Please email me directly instead.' });
  }
}
