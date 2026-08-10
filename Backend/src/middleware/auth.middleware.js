import { verifyToken } from "./jwt.middleware.js";

export const authUser = async (req, res, next) => {
  const token = req.cookies.token;
  // console.log("Auth-Middleware Token", token);

  if (!token) {
    return res.status(404).json({
      message: "Unauthorized Access",
      success: false,
    });
  }
  try {
    const decode = verifyToken(token);

    req.user = decode;
    next();
  } catch (err) {
    return res
      .status(400)
      .json({ message: "somthing wrong", success: false, err: err });
  }
};
