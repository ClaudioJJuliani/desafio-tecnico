import app from './app.js';
import sequelize from './config/db.js';

const PORT = process.env.PORT || 3000;

// Database Sync and Server Start
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected with success.');
    
    // Sync models - for development only. Use migrations for production.
    // await sequelize.sync({ force: false }); 
    
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Error connecting to database:', error);
    process.exit(1);
  }
};

startServer();
