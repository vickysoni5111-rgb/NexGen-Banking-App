




const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const twilio = require('twilio');
const http = require('http'); // File ke sabse upar add karein
const { initializeRealtime } = require('./realtime');

const app = express();
app.use(express.json());
app.use(cors());

// --- 1. TWILIO SETUP ---
require('dotenv').config(); // Sabse upar ye line add karein

const accountSid = process.env.TWILIO_ACCOUNT_SID; 
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = new twilio(accountSid, authToken);

// OTP storage (Memory mein temporarily save karne ke liye)
let tempOTPStore = {}; 

// --- 2. DATABASE CONNECTION ---
const mongoURI = 'mongodb://127.0.0.1:27017/nexgen_bank'; 
mongoose.connect(mongoURI)
  .then(() => console.log("✅ Database Connected"))
  .catch(err => console.log("⚠️ DB Error:", err));

// --- 3. MODELS ---

const Transaction = mongoose.model('Transaction', new mongoose.Schema({
  receiverName: String,
  receiverMobile: String,
  amount: Number,
  senderMobile: String,
  bankName: String,
  refId: String,
  date: { type: Date, default: Date.now }
}));

const User = mongoose.model('User', new mongoose.Schema({
  name: { type: String, required: true },
  mobile: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  aadhar: String,
  city: String,
  accountType: String
}));

// --- 4. API ROUTES ---

// [NEW] API: Send OTP
app.post('/api/send-otp', async (req, res) => {
  const { mobile } = req.body;
  if (!mobile) return res.status(400).json({ error: "Mobile number required" });

  const otp = Math.floor(100000 + Math.random() * 900000); // 6 digit OTP
  tempOTPStore[mobile] = otp; // Mobile number ke against OTP save kiya

  try {
    await client.messages.create({
      from: 'whatsapp:+14155238886',
      body: `Your NexGen Bank verification code is: *${otp}*. Valid for 5 minutes.`,
      to: `whatsapp:+91${mobile}`
    });
    console.log(`OTP for ${mobile} is ${otp}`);
    res.status(200).json({ message: "OTP sent successfully" });
  } catch (err) {
    console.error("Twilio OTP Error:", err.message);
    res.status(500).json({ error: "Failed to send OTP" });
  }
});

// [UPDATED] API: Registration with OTP Verify
app.post('/api/register', async (req, res) => {
  const { name, mobile, email, password, aadhar, city, accountType, otp } = req.body;

  // OTP Validation
  if (!tempOTPStore[mobile] || tempOTPStore[mobile] != otp) {
    return res.status(400).json({ error: "Invalid or Expired OTP" });
  }

  try {
    const newUser = new User({ name, mobile, email, password, aadhar, city, accountType });
    await newUser.save();

    // Registration Success hone par OTP delete kar dein
    delete tempOTPStore[mobile];

    // Welcome Message
    try {
      await client.messages.create({
        from: 'whatsapp:+14155238886', 
        body: `🎉 *Welcome ${name}!* \n\nYour professional account is now active at *NexGen Bank*. ✅`,
        to: `whatsapp:+91${mobile}`
      });
    } catch (twErr) { console.log("Welcome Msg Failed"); }

    res.status(201).json({ message: "Registration successful", user: name });
  } catch (err) {
    res.status(500).json({ error: "Registration failed: " + err.message });
  }
});

// TRANSACTION API (Unchanged)
app.post('/api/transactions', async (req, res) => {
  const { receiverName, amount, pin, bankName, receiverMobile } = req.body;
  if (pin !== "1234") return res.status(401).json({ error: "Invalid PIN" });

  const txRef = 'NEX' + Math.floor(100000 + Math.random() * 900000);
  const time = new Date().toLocaleTimeString();

  try {
    await client.messages.create({
      from: 'whatsapp:+14155238886', 
      body: `*NexGen Bank Alert* 💸\n\nSuccess ✅\nRef: ${txRef}\nAmount: $${amount}\nTo: ${receiverName}`,
      to: 'whatsapp:+917733012890' 
    });

    const newTx = new Transaction({ ...req.body, refId: txRef });
    await newTx.save();
    res.status(201).json({ status: "Success", ref: txRef });
  } catch (err) {
    res.status(201).json({ status: "Success" });
  }
});

app.get('/api/transactions', async (req, res) => {
    try {
      const data = await Transaction.find().sort({date: -1});
      res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
});


const server = http.createServer(app); 
initializeRealtime(server); // Live engine start

server.listen(5000, () => {
  console.log(`🚀 Server running on port 5000`);
});

// --- LOGIN API ---
app.post('/api/login', async (req, res) => {
  const { mobile, password } = req.body;

  try {
    // Database mein user ko find karein
    const user = await User.findOne({ mobile, password });

    if (user) {
      // Login success
      res.status(200).json({ 
        message: "Login successful", 
        user: { name: user.name, mobile: user.mobile, email: user.email } 
      });
    } else {
      // Galat credentials
      res.status(401).json({ error: "Invalid Mobile or Password" });
    }
  } catch (err) {
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

// --- 5. SERVER START ---
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});