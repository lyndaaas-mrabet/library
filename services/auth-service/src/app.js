const express = require('express');
const cors = require('cors');
const { UserRepository } = require('./repositories/UserRepository');
const { AuthService } = require('./services/AuthService');
const { AuthController } = require('./controllers/AuthController');
const { passwordHasher } = require('./security/passwordHasher');
const { createTokenService } = require('./security/tokenService');
const { createRouter } = require('./routes');
const { errorHandler } = require('./middlewares/errorHandler');

function createApp({ pool, jwtSecret, corsOrigin }) {
  const tokenService = createTokenService(jwtSecret);
  const authService = new AuthService(new UserRepository(pool), passwordHasher, tokenService);

  const app = express();
  app.use(cors({ origin: corsOrigin }));
  app.use(express.json());
  app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
  app.use('/api', createRouter({ authController: new AuthController(authService) }));
  app.use((req, res) => res.status(404).json({ error: 'Route introuvable' }));
  app.use(errorHandler);

  // server.js a besoin de authService pour créer le bibliothécaire
  return { app, authService };
}
module.exports = { createApp };