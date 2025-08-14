import User from "../models/User.js"
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken"
import sendEmail from "../config/sendEmail.js";

export const TestRouter = (req,res)=>{
    try{

        res.status(200).json({
            success:true,
            message:"The app is working fine"
        })

    }catch(error){
        res.status(500).json({
            success:false,
            message:"Internel server error"
        })
    }
}

export const SignUp = async(req,res)=>{
    try{

        const  {name,email,password,role} = req.body;

        const hashPassword = await bcrypt.hash(password,10);
        
        // check is user is already exits or not 

        const exitsUser = await User.findOne({email});
        if(exitsUser){
            return res.status(400).json({
                success:false,
                message:"User is Already exits",
            })
            
        }

        const otp = Math.floor(100000 + Math.random() * 900000);
        console.log("otp ",otp)
        const otpExpire = new Date(Date.now()+ 5 * 60 * 1000);


        // send otp to mail

        const subject = "You OTP for verification";
        const message = `<h2>Welcome ${name}!</h2> <p>You OTP is <b>${otp}</b>. It will expire in 5 minutes.</p>`
        await sendEmail(email,subject,message);

        // create user object and save into the data base

        const user = new User({
            name,
            email,
            password:hashPassword,
            role,
            otp,
            otpExpire,
            isVerified:false,
        })

        await user.save();
        console.log(`OTP of ${email} = ${otp}`);


        res.status(200).json({
            success:true,
            message:"User register successfully! OTP sent to email."
        })


    }catch(error){
        console.log("Error message : ",error)
        res.status(500).json({
            success:false,
            message:"Internel server error while trying to register."
        })
    }
}


export const VerifyOtp = async(req,res)=>{
    try{

        const {email,otp} = req.body;
        console.log("Front se aaya hu data ",email,otp)
        const user = await User.findOne({email});
        console.log(user)
        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found",
            })
        }

        if (user.otpExpire < Date.now()) {
            return res.status(400).json({ message: "Invalid or expired OTP" });
        }

        if(user.otp !== otp){
            return res.status(202).json({
                success:false,
                message:"invalid otp"
            })
        }

        user.isVerified = true;
        user.otp = null;
        user.otpExpire = null;

        await user.save();
        console.log("Kya yeha tak chala")

        return res.status(200).json({
            success:true,
            message:"Email verified successfully"
        })

    }catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Internel server error while verifying the user email"

        })
    }
}


export const Login = async(req,res)=>{
    try{
        const {email,password} = req.body;
        // check mail is registered or not 
        const user  = await User.findOne({email});
        if(!user){
            return res.status(404).json({
                success:false,
                message:"Email is not reistered",
            })
        }

        if (!user.isVerified) {
      return res.status(401).json({ message: "User is not verified. Please verify your email first." });
    }

        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({
                success:false,
                message:"Invalid credentails"
            })
        }

        const token = jwt.sign(
            {user},
            process.env.JWT_SECRET,
            {"expiresIn":'7d'}
        )

        return res.status(200).json({
            success:true,
            message:"User login successfully",
            token
        })

    }catch(error){
        console.log("Error ",error)
        return res.status(500).json({
            success:false,
            message:"Internal server error while trying ot login!"
        })
    }
}


export const VerifyToken = async(req,res,next)=>{
        const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
    return res.status(401).json({ success: false, message: "No token found" });
  }

    try{
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // assuming token has userId or email
    next();

    }
    catch(error){
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }
}

export const getUserData = async(req,res)=>{
   try {

    const user = await User.findById(req?.user?.user?._id).select("-password");
    console.log("USer m kya hai ",req.user.user._id)
    res.status(200).json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
}

export const passwordChange = async(req,res)=>{
    try{

        const user = await User.findById(req?.user?.user?._id);
        const {currentPassword,newPassword} = req.body;
        console.log(currentPassword, " ",newPassword)
        if(!user){
            return res.status(404).json({success:false,message:"User Not Found!"});
        }
        const isMatch =await bcrypt.compare(currentPassword,user.password);
        if(!isMatch){
            return res.status(400).json({ success: false, message: "Incorrect current password" });
        }

        const hashPassword = await bcrypt.hash(newPassword,10);
        user.password = hashPassword;
        await user.save();
        res.json({ success: true, message: "Password updated successfully" });

    }catch(error)
    {
        res.status(500).json({success:false,message:"Server error"});
    }
}