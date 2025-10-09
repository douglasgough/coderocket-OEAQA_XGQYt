import SignupHeader from '../components/signup/SignupHeader'
import SignupForm from '../components/signup/SignupForm'
import MembershipTiers from '../components/signup/MembershipTiers'
import SignupFooter from '../components/signup/SignupFooter'
export default function UserSignup() {
  return (
    <div className="min-h-screen bg-black">
      <SignupHeader />
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Join Outsider Loops
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Start your musical journey with thousands of premium loops and cutting-edge production tools
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <MembershipTiers />
          <SignupForm />
        </div>
      </main>
      <SignupFooter />
    </div>
  )
}