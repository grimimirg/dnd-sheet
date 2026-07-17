require('dotenv').config();
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const path = require('path');

// Import routes
const characterRoutes = require('./routes/character.routes');
const characterStatsRoutes = require('./routes/characterStats.routes');
const characterSpellAbilitiesItemsRoutes = require('./routes/characterSpellAbilitiesItems.routes');
const characterNotesRoutes = require('./routes/characterNotes.routes');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Load Swagger documentation
const swaggerDocument = YAML.load(path.join(__dirname, '../swagger.yaml'));

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// API Routes
app.use('/api/character', characterRoutes);
app.use('/api/character-stats', characterStatsRoutes);
app.use('/api/character-spell-abilities-and-items', characterSpellAbilitiesItemsRoutes);
app.use('/api/character-notes', characterNotesRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'DnD Character Sheet API',
    version: '1.0.0',
    documentation: '/api-docs'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API Documentation available at http://localhost:${PORT}/api-docs`);
  console.log(`Environment: ${process.env.NODE_ENV}`);
});

module.exports = app;
