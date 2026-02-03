const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const OPENAI_KEY = process.env.OPENAI_API_KEY;
if(!OPENAI_KEY){
  console.warn('Warning: OPENAI_API_KEY not set. Set it in .env or environment.');
}

app.post('/api/chat', async (req, res) => {
  const { message, history } = req.body || {};
  if(!message) return res.status(400).json({ error: 'Missing `message` in request body' });

  // Build messages for OpenAI
  const system = {
    role: 'system',
    content: 'You are an assistant for the Department of Biotechnology & Food Technology, Chandigarh University. Answer politely and concisely. When appropriate, provide actionable steps and links to the department pages. Ask clarifying questions if the user query is ambiguous.'
  };
  const messages = [ system ];
  if(Array.isArray(history)) messages.push(...history);
  messages.push({ role: 'user', content: message });

  try{
    const resp = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: 'gpt-3.5-turbo',
      messages,
      max_tokens: 600,
      temperature: 0.2
    }, {
      headers: {
        'Authorization': `Bearer ${OPENAI_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    res.json(resp.data);
  } catch(err){
    console.error('OpenAI error', err.response ? err.response.data : err.message);
    res.status(500).json({ error: err.response ? err.response.data : err.message });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, ()=>{ console.log(`Chat proxy server running on http://localhost:${port}`); });
