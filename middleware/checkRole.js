const checkRole = (requiredRole) => {
  return (req, res, next) => {
    if (!req.session.user) {
      // kalau belum login, ke login
      return res.redirect("/auth/login");
    }

    const userRole = req.session.user.role;

    // kalau cocok, lanjut
    if (userRole && userRole.toLowerCase() === requiredRole.toLowerCase()) {
      next();
    } else {
      // kalau role tidak cocok, tetap di halaman daftar buku
      console.log("⚠️ Role tidak cocok, kembali ke halaman daftar buku");
      return res.redirect("/buku/pengguna");
    }
  };
};

module.exports = checkRole;
