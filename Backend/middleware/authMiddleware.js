const jwt = require('jsonwebtoken');


// user middleware
//  const protect = (req,res,next) => {
//         const header = req.headers.authorization;
//         if(!header || !header.startsWith("Bearer ")){
//             return res.status(401).json({message : "no token", success : false})
//         }

//         const token = header.split(" ")[1];
//         try {
//         const decoded = jwt.verify(token, process.env.Jwt_Key);
//           console.log("DECODED:", decoded);

//         req.user = decoded;
//         next()
//         } catch(error){
//             return res.status(500).json({message : 'invalid token'})
//         }
// }


const protect = (req, res, next) => {
  try {
    const token = req.cookies.token; // 👈 CHANGE HERE
    // console.log("COOKIES =>", req.cookies);
    if (!token) {
      return res.status(401).json({
        message: "No token",
        success: false,
      });
    }

    const decoded = jwt.verify(token, process.env.Jwt_Key);

    // console.log("DECODED:", decoded);

    req.user = decoded;
    next();
  } catch (error) {
    console.log("ERROR:", error.message);
    return res.status(401).json({
      message: "Invalid token",
      success: false,
    });
  }
};

// auth Middleware

 const adminMidle = (req,res,next) => {
    if(!req.user || req.user.role !== "admin"){
      // console.log('user',req.user)
        return res.status(403).json({message : 'Admin access only'})
    }else{
        console.log('it is admin')
        next()
    }
}


module.exports = {protect, adminMidle}

