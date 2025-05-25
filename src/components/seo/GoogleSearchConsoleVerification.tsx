
import Head from "next/head";

interface GoogleSearchConsoleVerificationProps {
  verificationCode?: string;
}

export default function GoogleSearchConsoleVerification({ 
  verificationCode 
}: GoogleSearchConsoleVerificationProps) {
  // Default verification code placeholder - user will need to replace with actual code
  const defaultCode = "YOUR_VERIFICATION_CODE_HERE";
  const code = verificationCode || defaultCode;

  return (
    <Head>
      <meta name="google-site-verification" content={code} />
    </Head>
  );
}
