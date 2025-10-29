// index.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { graphqlHTTP } = require('express-graphql');
const schema = require('./graphql/schema');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Config
const PORT = process.env.PORT || 4000;

// Direct Atlas connection string with your username/password
const MONGODB_URI =
  process.env.MONGODB_URI ||
  'mongodb+srv://bit:bit@cluster0.98fxh3c.mongodb.net/taskdb?retryWrites=true&w=majority&appName=Cluster0';

// Connect to MongoDB Atlas
mongoose
  .connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log('✅ Connected to MongoDB Atlas'))
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

// GraphQL endpoint
app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    graphiql: true, // enable GraphiQL UI in dev
  })
);

// Root route
app.get('/', (_, res) =>
  res.send('🚀 Task Manager GraphQL API is running. Visit /graphql')
);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server ready at http://localhost:${PORT}/graphql`);
});
