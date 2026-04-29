import dotenv from 'dotenv';
dotenv.config();

const adminMiddleware = (req, res, next) => {
    const adminKey = req.headers['x-admin-key'];

    if (!adminKey || adminKey !== process.env.ADMIN_SECRET_KEY) {
        return res.status(403).json({
            success: false,
            message: "403 Forbidden: Invalid or missing admin key"
        });
    }

    next();
};

export default adminMiddleware;
