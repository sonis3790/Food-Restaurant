const nodemailer = require('nodemailer')
 const sendContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: "All fields required" });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "shouryasoni380@gmail.com",
        pass: "gkni ksrc qjtj ytak",
      },
    });

    await transporter.sendMail({
      from: email,
      to: "",
      subject: "New Contact Message",
      html: `
        <h3>New Message</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Message:</b> ${message}</p>
      `,
    });

    res.json({ message: "Message sent successfully 🚀" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = {sendContact};