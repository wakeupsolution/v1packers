
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const {
      name,
      phone,
      moving_from,
      moving_to,
      moving_type,
      source,
    } = await req.json();

    // Validate required fields
    if (
      !name ||
      !phone ||
      !moving_from ||
      !moving_to ||
      !moving_type
    ) {
      return NextResponse.json(
        { success: false, message: "All required fields must be filled" },
        { status: 400 }
      );
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      return NextResponse.json(
        { success: false, message: "Invalid mobile number" },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"V1 Packers & Movers" <${process.env.SMTP_USER}>`,
      to: process.env.REGISTRATION_EMAIL,
      replyTo: process.env.SMTP_USER,
      subject: "New Moving Enquiry - V1 Packers & Movers",
      html: `
        <div style="font-family:Arial;padding:20px">
          <h2 style="color:#082D52">New Moving Enquiry</h2>

          <table cellpadding="10" cellspacing="0" border="1"
            style="border-collapse:collapse;width:100%">
            <tr>
              <td><b>Name</b></td>
              <td>${escapeHtml(name)}</td>
            </tr>
            <tr>
              <td><b>Mobile</b></td>
              <td>${escapeHtml(phone)}</td>
            </tr>
            <tr>
              <td><b>Moving From</b></td>
              <td>${escapeHtml(moving_from)}</td>
            </tr>
            <tr>
              <td><b>Moving To</b></td>
              <td>${escapeHtml(moving_to)}</td>
            </tr>
            <tr>
              <td><b>Moving Type</b></td>
              <td>${escapeHtml(moving_type)}</td>
            </tr>
            <tr>
              <td><b>Source</b></td>
              <td>${escapeHtml(source || "Not specified")}</td>
            </tr>
          </table>

          <p>V1 Packers & Movers Website Enquiry</p>
        </div>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "Enquiry sent successfully",
    });

  } catch (error) {
    console.error("SMTP Error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to send enquiry" },
      { status: 500 }
    );
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);
}

