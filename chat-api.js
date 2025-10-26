// API endpoint handler for OpenAI-style streaming
// This can be added to your backend or used as a standalone API route

const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// OpenAI-style streaming endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, stream = true } = req.body;
    
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages array is required' });
    }

    // Set up streaming headers
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    // Simulate streaming response (replace with actual OpenAI API call)
    const response = "I'm Axiom, your AI study assistant! I can help you with homework, explain concepts, and provide study guidance. What would you like to learn about today?";
    
    if (stream) {
      // Simulate token-by-token streaming
      const tokens = response.split(' ');
      
      for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i] + (i < tokens.length - 1 ? ' ' : '');
        
        const chunk = {
          id: `chatcmpl-${Date.now()}`,
          object: 'chat.completion.chunk',
          created: Math.floor(Date.now() / 1000),
          model: 'gpt-3.5-turbo',
          choices: [{
            index: 0,
            delta: { content: token },
            finish_reason: i === tokens.length - 1 ? 'stop' : null
          }]
        };
        
        res.write(`data: ${JSON.stringify(chunk)}\n\n`);
        
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 50 + Math.random() * 100));
      }
      
      res.write('data: [DONE]\n\n');
    } else {
      // Non-streaming response
      res.json({
        id: `chatcmpl-${Date.now()}`,
        object: 'chat.completion',
        created: Math.floor(Date.now() / 1000),
        model: 'gpt-3.5-turbo',
        choices: [{
          index: 0,
          message: {
            role: 'assistant',
            content: response
          },
          finish_reason: 'stop'
        }]
      });
    }
    
    res.end();
    
  } catch (error) {
    console.error('Chat API Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', service: 'Axiom Chat API' });
});

module.exports = app;
