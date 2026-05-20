import nodemailer from "nodemailer";
import nodeHtmlToImage from "node-html-to-image";
import { env } from "../config/env.js";

let transporter;

async function initMailer() {
  if (env.smtpUser && env.smtpPass) {
    // Standard SMTP setup (e.g. Gmail)
    transporter = nodemailer.createTransport({
      host: env.smtpHost,
      port: env.smtpPort,
      secure: env.smtpPort === 465, 
      auth: {
        user: env.smtpUser,
        pass: env.smtpPass,
      },
    });
    console.log("Mailer configured with real SMTP:", env.smtpUser);
  } else {
    console.warn("SMTP_USER and SMTP_PASS are missing in .env! Falling back to console-only logging.");
  }
}

export async function sendOtpEmail(to, otp) {
  if (!transporter && (env.smtpUser && env.smtpPass)) {
    await initMailer();
  }

  // If still no transporter (because no env vars), just log and gracefully return
  if (!transporter) {
    console.warn(`\n[DRY RUN] OTP EMAIL DISPATCHED TO: ${to}`);
    console.warn(`[DRY RUN] OTP CODE IS: ${otp}\n`);
    return { info: { messageId: "dry_run" }, previewUrl: "" };
  }

  const info = await transporter.sendMail({
    from: `"Blood Bank Cloud" <${env.smtpUser}>`,
    to: to,
    subject: "Your Registration OTP",
    text: `Your OTP for Blood Bank Cloud registration is: ${otp}. It expires in 10 minutes.`,
    html: `<p>Your OTP for Blood Bank Cloud registration is: <strong>${otp}</strong>.</p><p>It expires in 10 minutes.</p>`,
  });

  console.log("OTP Email dynamically sent to actual recipient: %s", to);
  return { info, previewUrl: "" };
}

export async function sendAppointmentEmail(to, details) {
  if (!transporter && (env.smtpUser && env.smtpPass)) {
    await initMailer();
  }

  if (!transporter) {
    console.warn(`\n[DRY RUN] APPOINTMENT EMAIL DISPATCHED TO: ${to}`);
    return { info: { messageId: "dry_run" } };
  }

  const { hospitalName, type, date } = details;
  const visitType = type === 'AT_HOME' ? 'Home Collection' : 'Hospital Visit';
  const displayDate = date ? new Date(date).toLocaleDateString() : 'To Be Confirmed';

  const info = await transporter.sendMail({
    from: `"Blood Bank Cloud" <${env.smtpUser}>`,
    to: to,
    subject: "Donation Appointment Confirmed",
    text: `Thank you! Your ${visitType} appointment has been successfully requested.`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #e53e3e;">Thank you for stepping up to donate!</h2>
        <p>Your <strong>${visitType}</strong> appointment has been successfully requested.</p>
        <div style="background: #f7fafc; padding: 15px; border-radius: 5px; margin: 20px 0;">
           <p style="margin: 5px 0;"><strong>Hospital:</strong> ${hospitalName || 'Pending Assignment'}</p>
           <p style="margin: 5px 0;"><strong>Date:</strong> ${displayDate}</p>
        </div>
        <p>We will notify you once the hospital assigns a precise schedule.</p>
      </div>
    `,
  });

  console.log("Appointment Email dynamically sent to actual recipient: %s", to);
  return { info };
}

export async function sendSosEmail(toEmails, details) {
  if (!transporter && (env.smtpUser && env.smtpPass)) {
    await initMailer();
  }

  if (!transporter) {
    console.warn(`\n[DRY RUN] EMERGENCY SOS EMAIL DISPATCHED TO: ${toEmails.join(', ')}`);
    return { info: { messageId: "dry_run" } };
  }

  const { hospitalName, bloodGroup, units } = details;

  const info = await transporter.sendMail({
    from: `"Blood Bank Cloud SOS" <${env.smtpUser}>`,
    to: toEmails.join(', '),
    subject: `🚨 URGENT SOS: ${hospitalName} needs ${bloodGroup} Blood!`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 2px solid #e53e3e; border-radius: 8px; overflow: hidden;">
        <div style="background: #e53e3e; color: white; padding: 20px; text-align: center;">
           <h1 style="margin: 0;">CRITICAL SOS DISPATCH</h1>
        </div>
        <div style="padding: 20px;">
          <p style="font-size: 1.1rem;"><strong>${hospitalName}</strong> has triggered the network alarm.</p>
          <div style="background: #fef2f2; padding: 20px; text-align: center; font-size: 1.4rem; border-radius: 5px; margin: 20px 0; border: 1px solid #fecaca; color: #991b1b;">
             They urgently require <strong>${units} Unit(s)</strong> of <strong>${bloodGroup}</strong> blood.
          </div>
          <p>If you have surplus inventory, please log in to the Central Dashboard immediately to acknowledge and fulfill this request!</p>
          <a href="${env.frontendOrigin}" style="display: block; width: 100%; text-align: center; background: #e53e3e; color: white; text-decoration: none; padding: 15px 0; border-radius: 5px; font-weight: bold; font-size: 1.1rem; margin-top: 20px;">Open Dashboard</a>
        </div>
      </div>
    `,
  });

  console.log("SOS Broadcast Email dynamically sent to: %s", toEmails.join(', '));
  return { info };
}

export async function sendGiftCardEmail(to, donorName, donationCount, bloodGroup, apptDate) {
  if (!transporter && (env.smtpUser && env.smtpPass)) {
    await initMailer();
  }

  if (!transporter) {
    console.warn(`\n[DRY RUN] HERO CARD EMAIL DISPATCHED TO: ${to}`);
    return { info: { messageId: "dry_run" } };
  }

  let rankName = "Bronze Hero";
  let colorStart = "#b87333";
  let colorEnd = "#f4a460";
  let textColor = "#fff";
  let emoji = "🥉";

  if (donationCount >= 2) { 
    rankName = "Silver Hero"; 
    colorStart = "#8c92ac"; 
    colorEnd = "#e2e2e2"; 
    textColor = "#333";
    emoji = "🥈";
  }
  if (donationCount >= 5) { 
    rankName = "Gold Hero"; 
    colorStart = "#b8860b"; 
    colorEnd = "#ffd700"; 
    textColor = "#333";
    emoji = "🥇";
  }
  if (donationCount >= 10) { 
    rankName = "Platinum Hero"; 
    colorStart = "#3a3a3a"; 
    colorEnd = "#8a8a8a"; 
    textColor = "#fff";
    emoji = "💎";
  }

  const livesSaved = donationCount * 3;
  const displayDate = apptDate ? new Date(apptDate).toLocaleDateString() : new Date().toLocaleDateString();

  const cardHtml = `
    <html>
      <head>
        <style>
          body {
            margin: 0;
            padding: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 450px;
            height: 562px;
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
          }
          .card {
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, ${colorStart}, ${colorEnd});
            color: ${textColor};
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            position: relative;
            overflow: hidden;
            box-sizing: border-box;
            padding: 2.5rem 2rem;
          }
          .overlay {
            position: absolute; top: -50%; left: -50%; width: 200%; height: 200%;
            background: radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 60%);
            transform: rotate(30deg); pointer-events: none;
          }
          .content {
            position: relative;
            z-index: 1;
            text-align: center;
          }
          .emoji {
            font-size: 4rem;
            margin-bottom: 0.5rem;
            text-shadow: 0 4px 10px rgba(0,0,0,0.1);
          }
          .rank {
            font-size: 2.2rem; margin: 0; text-transform: uppercase; letter-spacing: 2px; font-weight: 900;
          }
          .badge {
            background: rgba(0,0,0,0.1); display: inline-block; padding: 0.4rem 1rem; border-radius: 30px; margin-top: 1rem; font-weight: bold; letter-spacing: 1px;
          }
          .name-section {
            margin: 2rem 0;
          }
          .certifies {
            margin: 0 0 0.5rem 0; font-size: 1.1rem; opacity: 0.9;
          }
          .name {
            margin: 0; font-size: 2.8rem; font-weight: 800; line-height: 1.1;
          }
          .count {
            margin: 1rem 0 0 0; font-size: 1.2rem; opacity: 0.9;
          }
          .stats {
            background: rgba(255,255,255,0.2); backdrop-filter: blur(10px); padding: 1.5rem; border-radius: 15px; border: 1px solid rgba(255,255,255,0.3);
          }
          .saved {
            margin: 0 0 0.5rem 0; font-size: 1.4rem; text-align: center;
          }
          .number {
            font-size: 2rem; display: inline-block; margin: 0 5px;
          }
          .footer {
            display: flex; justify-content: space-between; margin-top: 1rem; font-size: 0.9rem; border-top: 1px solid rgba(0,0,0,0.1); padding-top: 1rem;
          }
          .branding {
            position: absolute; bottom: 15px; width: 100%; left: 0; text-align: center; font-size: 0.8rem; opacity: 0.7; font-weight: bold; letter-spacing: 1px;
          }
          .header-title {
            position: absolute;
            top: 20px;
            width: 100%;
            left: 0;
            text-align: center;
            font-size: 1.1rem;
            font-weight: bold;
            letter-spacing: 2px;
            text-transform: uppercase;
            opacity: 0.85;
            z-index: 2;
          }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="overlay"></div>
          <div class="header-title">🩸 Blood Bank Cloud</div>
          <div class="content">
            <div class="emoji">${emoji}</div>
            <h2 class="rank">${rankName}</h2>
            <div class="badge">OFFICIAL CERTIFICATE</div>
          </div>
          <div class="content name-section">
            <p class="certifies">This certifies that</p>
            <h1 class="name">${donorName}</h1>
            <p class="count">has completed <strong>${donationCount}</strong> successful donation(s)</p>
          </div>
          <div class="content stats">
            <h3 class="saved">Potentially Saved <span class="number">${livesSaved}</span> Lives!</h3>
            <div class="footer">
              <div><strong>Blood Group:</strong> ${bloodGroup}</div>
              <div><strong>Date:</strong> ${displayDate}</div>
            </div>
          </div>
          <div class="branding">BLOOD BANK CLOUD</div>
        </div>
      </body>
    </html>
  `;

  let imageBuffer = null;
  try {
    imageBuffer = await nodeHtmlToImage({
      html: cardHtml,
      quality: 100,
      type: 'png'
    });
  } catch (err) {
    console.error("Failed to generate image buffer", err);
  }

  const emailHtml = `
    <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #1a202c; color: white; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.2);">
      <div style="background: linear-gradient(135deg, #e53e3e, #9b2c2c); padding: 40px 20px; text-align: center;">
        <h1 style="margin: 0; font-size: 2.5rem; text-transform: uppercase; letter-spacing: 2px;">Thank You!</h1>
        <p style="font-size: 1.2rem; opacity: 0.9; margin-top: 10px;">Your donation was successful.</p>
      </div>
      <div style="padding: 40px 30px; text-align: center;">
        <h2 style="font-size: 1.8rem; margin-top: 0; color: ${colorStart};">${rankName} Unlocked!</h2>
        <p style="font-size: 1.2rem; line-height: 1.6; color: #a0aec0;">
          Congratulations <strong>${donorName}</strong>! You have officially completed <strong>${donationCount}</strong> life-saving donation(s). That means you have potentially saved up to <strong>${livesSaved}</strong> lives!
        </p>
        <p style="color: #718096; font-size: 1rem; margin-top: 30px;">
          We have attached your personalized <strong>Hero Card</strong> to this email. Download the image and post it on your social media to inspire others to donate!
        </p>
      </div>
    </div>
  `;

  const mailOptions = {
    from: `"Blood Bank Cloud Rewards" <${env.smtpUser}>`,
    to: to,
    subject: `🎉 Congratulations ${donorName}! You are a Level ${donationCount} Hero!`,
    html: emailHtml
  };

  if (imageBuffer) {
    mailOptions.attachments = [
      {
        filename: `Hero_Card_${donorName.replace(/\s+/g, '_')}.png`,
        content: imageBuffer,
        contentType: 'image/png'
      }
    ];
  }

  const info = await transporter.sendMail(mailOptions);
  console.log("Hero Card Email (with PNG attachment) sent to: %s", to);
  return { info };
}
