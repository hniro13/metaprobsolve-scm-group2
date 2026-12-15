const express = require('express');
const session = require('express-session');

const app = express();
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || 'probsolve-dev-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, maxAge: 30 * 60 * 1000 },
}));

app.use('/auth', require('./auth/authController'));
app.use('/problems', require('./problem/problemController'));
app.use('/workspaces', require('./workspace/workspaceController'));
app.use('/repositories', require('./repository/repositoryController'));
app.use('/issues', require('./issue/issueController'));
app.use('/events', require('./event/eventController'));
app.use('/report', require('./report/reportController'));

app.use((req, res) => res.status(404).json({ error: 'Not found' }));

module.exports = app;
