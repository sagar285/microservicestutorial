const jwt = require('jsonwebtoken');

const authMiddleware = async (req, res, next) => {
    try{
        const authHeader = req.headers.authorization;
        console.log(authHeader);
        if(!authHeader || !authHeader.startsWith('Bearer ')){
            return res.status(401).json({ message: "Unauthorized" });
        }
        const token = authHeader.split(' ')[1];
        console.log(token);
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log(decoded);
        req.headers['x-user-id'] = decoded.id;
        req.headers['x-user-email'] = decoded.email;
        req.headers['x-user-role'] = decoded.role;
        next();
    }catch(error){
        res.status(500).json({ message: error.message });
    }
}

module.exports = authMiddleware;