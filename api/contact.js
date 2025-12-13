// /api/contact.js
import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const { nimi, puhelin, email, viesti } = req.body || {};

  if (!nimi || !email || !viesti) {
    return res.status(400).json({ ok: false, error: 'Puuttuva kenttä' });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.CONTACT_SMTP_HOST,
      port: Number(process.env.CONTACT_SMTP_PORT || 465),
      secure: true,
      auth: {
        user: process.env.CONTACT_SMTP_USER,
        pass: process.env.CONTACT_SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `Laituri-sivun lomake <${process.env.CONTACT_FROM}>`,
      to: process.env.CONTACT_TO,         // ← MARKUKSEN SÄHKÖPOSTI
      replyTo: email,                     // ← vastaus menee lomakkeen täyttäjälle
      subject: `Uusi viesti sivulta – ${nimi}`,
      text: `
Nimi: ${nimi}
Puhelin: ${puhelin || '-'}
Sähköposti: ${email}

Viesti:
${viesti}
      `.trim(),
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Mail error:', err);
    return res.status(500).json({ ok: false, error: 'Viestin lähetys epäonnistui' });
  }
}