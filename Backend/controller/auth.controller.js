const User = require("../models/user.model.js");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.signup = async (req, res, next) => {
  try {
    if (!req.body.password) {
      return res.status(400).json({
        success: false,
        error: "Password is required",
      });
    }
     if(req.user?.role  !== "super" && req.body.role == "admin"){
            return res.status(403).json({
                success: false,
                error: "Only super users can create admin account!"
            })
        }
    const hashedPassword = await bcryptjs.hash(req.body.password, 10);
    const newUser = await User.create({
      ...req.body,
      password: hashedPassword,
    });
    delete newUser.password;
    res.status(201).json({
      success: true,
      data: newUser,
    });
  } catch (error) {
    next(error);
  }
};
exports.signin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: "Email and password are required",
      });
    }
    const user = await User.findOne({ email: email }).select("+password");
    if (!user) {
      return res.status(401).json({
        success: false,
        error: "Unauthorization",
      });
    }
    const isMatch = await bcryptjs.compare(password, user.password);
    if(!isMatch){
            return res.status(401).json({
                success: false,
                error: "Password does not match!"
            })
        }

    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_LIFETIME,
    });

    const cookieDomain = process.env.COOKIE_DOMAIN?.trim();
    const cookieSameSite = process.env.COOKIE_SAMESITE?.trim() || "Lax";

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: Number(process.env.COOKIE_EXPIRE || 1) * 24 * 60 * 60 * 1000,
      domain: cookieDomain || "localhost",
      sameSite: cookieSameSite,
    });
    res.status(200).json({
      success: true,
      result: {
        username: user.username,
        email: user.email,
        role: user.role,
        token: token,
      },
    });
  } catch (error) {
    next(error);
  }
};
exports.signout = async (req, res, next) => {
    try {
        if(!req.user){
            return res.status(401).json({
                success: false,
                error: "Unauthorization"
            })
        }

        const cookieDomain = process.env.COOKIE_DOMAIN?.trim();
        const cookieSameSite = process.env.COOKIE_SAMESITE?.trim() || "Lax";

        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: Number(process.env.COOKIE_EXPIRE || 1) * 24 * 60 * 60 * 1000,
            domain: cookieDomain || "localhost",
            sameSite: cookieSameSite
        })


        res.status(200).json({
            success: true,
            result: "Signout successfully!"
        })
    } catch (error) {
        next(error)
    }
}

exports.me = async (req, res, next) => {
    try{
        
        if(!req.user){
            return res.status(401).json({
                success: false,
                error: "Unauthorization"
            })
        }

        res.status(200).json({
            success: true,
            result: req.user
        })
    }catch(error){
        next(error)
    }
}
