import React from 'react';
import LoginForm from '@/components/auth/LoginForm';
import Head from 'next/head';

const LoginPage: React.FC = () => {
  return (
    <>
      <Head>
        <title>Login - Terabox Storage</title>
      </Head>
      <LoginForm />
    </>
  );
};

export default LoginPage;