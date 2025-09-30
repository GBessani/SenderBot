const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const client = new Client({
  authStrategy: new LocalAuth(),
});

client.on('qr', (qr) => {
  qrcode.generate(qr, { small: true });
  console.log('Escaneie o QR code acima com o WhatsApp!');
});

client.on('ready', () => {
  console.log('Bot pronto!');
});

// Endpoint para enviar mensagem
app.post('/send-message', async (req, res) => {
  const { phone, message } = req.body;
  if (!phone || !message) {
    return res.status(400).json({ error: 'Telefone e mensagem obrigatórios.' });
  }
  try {
    // O número deve estar no formato internacional, ex: 5511999999999@c.us
    const chatId = `${phone}@c.us`;
    await client.sendMessage(chatId, message);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao enviar mensagem', details: err.message });
  }
});

client.initialize();

app.listen(3001, () => {
  console.log('API rodando na porta 3001');
});