const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI);

const TestCode = mongoose.model('TestCode', new mongoose.Schema({ code: String }));

(async () => {
  const newCode = Math.random().toString(36).substring(7);  // Simple random code
  await TestCode.create({ code: newCode });
  console.log(`New code: ${newCode}`);
  process.exit();
})();