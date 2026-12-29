const roleMiddleware = (...allowedRoles) => {
    return (req, res, next) => {

        
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required'
            });
        }

        if (allowedRoles.length === 0) {
            return res.status(500).json({
                success: false,
                message: 'Server permission configuration error'
            });
        }

        
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: 'Access denied. You do not have permission'
            });
        }

        next();
    };
};

module.exports = roleMiddleware;