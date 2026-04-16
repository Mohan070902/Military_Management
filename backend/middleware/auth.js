module.exports = function(role) {
    return (req, res, next) => {
        if(req.headers.role !== role){
            return res.status(403).send("Access Denied");
        }
        next();
    }
}