const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  mobile: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  // Har user ko registration par default balance milega
  balances: {
    sbi: { type: Number, default: 80000 },
    canara: { type: Number, default: 50000 },
    boi: { type: Number, default: 20000 }
  },
  aadhar: String,
  city: String,
  accountType: String
});