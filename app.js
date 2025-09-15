require("dotenv").config();
const createError = require("http-errors");
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const logger = require("./src/util/logger");

const indexRouter = require("./src/routes/IndexRoute.js");
const AboutRouter = require("./src/routes/AboutRoute.js");
const MoviesRouter = require("./src/routes/MoviesRoute.js");

const app = express();

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));


//// re add when auth is implemented
// app.use(
//     session({
//         secret: process.env.SESSION_SECRET,
//         resave: false,
//         saveUninitialized: true,
//         cookie: { httpOnly: true, secure: false, maxAge: 60000 },
//     })
// );


// // middleware to make 'user' available in templates
// app.use((req, res, next) => {
//     res.locals.isauthenticated = !!req.session.user
//     res.locals.username = req.session.user ? req.session.user.username : null
//     next()
// });

// routes
app.use("/", indexRouter);
app.use("/about", AboutRouter);
app.use("/movies", MoviesRouter);





// catch 404 and forward to error handler
app.use(function (req, res, next) {
    next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
    // set locals, only providing error in development
    res.locals.message = err.message;
    res.locals.error = req.app.get("env") === "development" ? err : {};

    // render the error page
    res.status(err.status || 500);
    res.render("error");
});

module.exports = app;

