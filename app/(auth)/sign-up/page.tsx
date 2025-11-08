import React from 'react'
import AuthForm from '@/components/AuthForm'
const page = () => {
  // console.log("Project:", process.env.FIREBASE_PROJECT_ID);
  // console.log("Client email:", process.env.FIREBASE_CLIENT_EMAIL);
  // console.log("Private key starts with:", process.env.FIREBASE_PRIVATE_KEY)

  return <AuthForm type="sign-up" />
}

export default page