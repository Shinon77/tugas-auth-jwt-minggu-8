const checkRole = (requiredRole) => {

  return (req, res, next) => {

    if (!req.user) {
      return res.status(500).json({
        success: false,
        message: "Kesalahan server: req.user tidak ditemukan."
      });
    }

    if (req.user.role !== requiredRole) {
      return res.status(403).json({
        success: false,
        message: `Akses ditolak. Hanya role '${requiredRole}' yang diizinkan.`
      });
    }

    next();
  };
};

module.exports = checkRole;