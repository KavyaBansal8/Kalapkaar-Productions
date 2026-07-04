import SignInForm from '@/components/auth/SignInForm';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';

export const metadata = {
  title: 'Sign In | Kalapkaar',
  description: 'Sign in to your Kalapkaar account',
};

export default async function SignInPage() {
  const user = await getCurrentUser();
  
  // Redirect if user is already logged in
  if (user) {
    redirect('/auth/welcome');
  }
  
  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8" 
         style={{ backgroundImage: "linear-gradient(to bottom, #26180A, #0E0804)" }}>
      <SignInForm />
    </div>
  );
}