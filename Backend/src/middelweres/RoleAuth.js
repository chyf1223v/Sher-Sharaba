const authorize = (roles = []) => {
      if (typeof roles === 'string') {
        roles = [roles];
      }
    
      return (req, res, next) => {
        // Ensure the user object is available (set by ensureAuthenticated middleware)
        if (!req.user || !req.user.role) {
          return res.status(401).json({ message: "Unauthorized: No user role found" });
        }
    
        // Check if the user's role is allowed to access the route.
        if (!roles.includes(req.user.role)) {
          return res.status(403).json({ message: "Forbidden: You do not have permission to access this resource" });
        }
        next();
      };
    };
    
    module.exports = { authorize };
    