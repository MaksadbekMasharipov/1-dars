const jwt = require("jsonwebtoken")

const superAdminMiddleware = async (req, res, next) => {
    try {
        // ma'lumotlarni olish
        const authorization = req.headers.authorization

        // Bazadan qarash
        if (!authorization) {
            return res.status(401).json({
                message: "Oldin ro'yxatdan o'ting"
            })
        }
        // Tokenni olish
        const token = authorization.split(" ")[1]

        const decode = jwt.verify(token, process.env.SEKRET_KEY)
        
        if (decode.role !== "superadmin") {
            return res.status(401).json({
                message: "You are not superAdmin"
            })
        }
        req.user = decode

        next()
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

module.exports = superAdminMiddleware