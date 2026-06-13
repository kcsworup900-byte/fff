const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Gmail setup (USE NEW App Password)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "infohealingsecrets@gmail.com",
    pass: "PASTE_NEW_APP_PASSWORD_HERE"
  }
});

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// CONTACT FORM ROUTE
app.post("/contact", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    await transporter.sendMail({
      from: "infohealingsecrets@gmail.com",
      to: "infohealingsecrets@gmail.com",
      subject: "New Contact Form Submission",
      text: `
Name: ${name}
Email: ${email}

Message:
${message}
`
    });

    res.json({ success: true, message: "Email sent" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// FORUM / JOIN ROUTE
app.post("/join", async (req, res) => {
  const { name, message } = req.body;

  try {
    await transporter.sendMail({
      from: "infohealingsecrets@gmail.com",
      to: "infohealingsecrets@gmail.com",
      subject: "New Forum Join Request",
      text: `
Name: ${name}

Message:
${message}
`
    });

    res.json({ success: true, message: "Join request sent" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// START SERVER
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});

// VERIFY EMAIL SETUP
transporter.verify((error, success) => {
  if (error) {
    console.log("SMTP ERROR:", error);
  } else {
    console.log("Email server ready");
  }
});
