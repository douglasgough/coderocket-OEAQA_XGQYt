import LoginHeader from '../components/login/LoginHeader'
import LoginForm from '../components/login/LoginForm'
import SocialLogin from '../components/login/SocialLogin'
import LoginFooter from '../components/login/LoginFooter'
export default function UserLogin() {
  return (
    <div className="min-h-screen bg-black">
      <LoginHeader />
      <main className="container mx-auto px-4 py-8 max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Welcome Back
          </h1>
          <p className="text-gray-300">
            Sign in to continue your musical journey
          </p>
        </div>
        <div className="space-y-6">
          <SocialLogin />
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-black text-gray-400">Or continue with email</span>
            </div>
          </div>
          <LoginForm />
        </div>
      </main>
      <LoginFooter />
    </div>
  )
}