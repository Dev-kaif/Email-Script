import { Resend } from "resend";
import "dotenv/config";

export const resendClient = new Resend(process.env.RESEND_API_KEY);