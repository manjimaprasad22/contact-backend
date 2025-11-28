const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");

const validateTokenHandler = asyncHandler(async (req, res, next) => {
    let token;
    const authHeader = req.headers.authorization || req.headers.Authorization;
    if (authHeader && authHeader.startsWith("Bearer")) {
        try {
            token = authHeader.split(" ")[1];
            const decoded = jwt.verify(token, process.env.SECRET_KEY);
            req.user = decoded;
            next();
            
        } catch (error) {
            res.status(401);
            throw new Error("User is not authorized");
        }
    }
    if (!token) {
        res.status(401);
        throw new Error("User is not authorized, no token");
    }
});

module.exports = { validateTokenHandler };