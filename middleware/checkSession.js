const checkSession = (req, res, next) => {
    if (req.session && req.session.user) {
        next(); // lanjut ke halaman berikutnya
    } else {
        res.redirect("/auth/login"); // arahkan ke login jika belum login
    }
};

module.exports = checkSession;
