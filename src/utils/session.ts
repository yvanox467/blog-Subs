import express from 'express';
import session from 'express-session';
import passport from 'passport';

const app = express();

app.use(
  session({
    secret: 'your_secret_key', 
    saveUninitialized: false,
    cookie: {
      secure: false, 
      maxAge: 1000 * 60 * 60 * 24, // 1 day
    },
  })
);

app.use(passport.initialize());
app.use(passport.session()); // required for persistent login sessions
