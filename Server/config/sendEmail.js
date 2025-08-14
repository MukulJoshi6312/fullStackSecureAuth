import nodeMailer from "nodemailer"

const sendEmail = async(email,subject,message) => {

    try{

        const transporter = nodeMailer.createTransport({
            service:"gmail",
            auth:{
                user:process.env.EMAIL_USER,
                pass:process.env.EMAIL_PASS,
            }
        });

        const mailOption = {
            from : process.env.MAIL_USER,
            to : email,
            subject:subject,
            html:message,
        }

        await transporter.sendMail(mailOption);
        console.log("Email send successfully");

    }catch(error){
        console.error("Email sending failed ",error);
    }
  
}

export default sendEmail