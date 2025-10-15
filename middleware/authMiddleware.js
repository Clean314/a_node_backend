const jwt = require("jsonwebtoken");

function auth(req, res, next) {
    const token = req.header("Authorization")?.split(" ")[1];
    if (!token) {
        return res.status(401).json({ error: "인증 토큰이 없습니다." });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId;
        next();
    } catch (err) {
        res.status(401).json({ error: "유효하지 않은 토큰입니다." });
    }
}

module.exports = auth;