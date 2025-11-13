// middleware/permission.js
const checkPermission = (module, action) => {
  return (req, res, next) => {
    try {
      const user = req.user;
      
      if (!user || !user.role) {
        return res.status(403).json({
          success: false,
          message: 'Access denied. No permissions assigned.'
        });
      }

      // Super admin has all permissions
      if (user.role.name === 'super_admin') {
        return next();
      }

      const modulePermission = user.role.permissions.find(
        perm => perm.module === module
      );

      if (!modulePermission) {
        return res.status(403).json({
          success: false,
          message: `Access denied. No permissions for ${module} module.`
        });
      }

      const hasPermission = modulePermission.actions.includes('all') || 
                           modulePermission.actions.includes(action);

      if (!hasPermission) {
        return res.status(403).json({
          success: false,
          message: `Access denied. Required permission: ${action} for ${module}`
        });
      }

      next();
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Permission check failed'
      });
    }
  };
};

module.exports = { checkPermission };