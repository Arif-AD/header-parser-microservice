const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

// Route untuk Request Header Parser
app.get("/api/whoami", (req, res) => {
  // Mendapatkan IP pengguna (mendukung proxy dari layanan cloud seperti Vercel)
  const ipaddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  
  // Mendapatkan bahasa pilihan (Accept-Language)
  const language = req.headers['accept-language'];
  
  // Mendapatkan informasi perangkat lunak (User-Agent)
  const software = req.headers['user-agent'];

  res.json({
    ipaddress: ipaddress,
    language: language,
    software: software
  });
});

const listener = app.listen(process.env.PORT || 3000, () => {
  console.log('Aplikasi berjalan pada port ' + listener.address().port);
});