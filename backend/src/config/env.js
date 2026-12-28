import "dotenv/config"

export const ENV ={
     PORT: process.env.PORT,
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET_KEY,
  SMTP_USER: process.env.SMTP_USER,
  SMTP_PASS:process.env.SMTP_PASS
}