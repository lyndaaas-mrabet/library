const { Router } = require('express');

// Ce service ne gère que deux adresses publiques.
function createRouter({ authController }) {
  const router = Router();
  router.post('/auth/register', authController.register);
  router.post('/auth/login', authController.login);
  return router;
}
module.exports = { createRouter };