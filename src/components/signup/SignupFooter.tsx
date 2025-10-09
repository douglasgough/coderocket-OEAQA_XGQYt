import { Shield, Lock, CreditCard } from 'lucide-react'
export default function SignupFooter() {
  return (
    <footer className="border-t border-gray-800 py-8 px-4 mt-12">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <Shield className="h-8 w-8 text-green-400 mx-auto" />
            <h3 className="font-semibold text-white">Secure & Safe</h3>
            <p className="text-sm text-gray-400">
              Your data is protected with enterprise-grade security
            </p>
          </div>
          <div className="space-y-2">
            <Lock className="h-8 w-8 text-blue-400 mx-auto" />
            <h3 className="font-semibold text-white">Privacy First</h3>
            <p className="text-sm text-gray-400">
              We never share your personal information with third parties
            </p>
          </div>
          <div className="space-y-2">
            <CreditCard className="h-8 w-8 text-purple-400 mx-auto" />
            <h3 className="font-semibold text-white">No Hidden Fees</h3>
            <p className="text-sm text-gray-400">
              Transparent pricing with no surprise charges
            </p>
          </div>
        </div>
        <div className="text-center mt-8 pt-8 border-t border-gray-800">
          <p className="text-sm text-gray-500">
            &copy; 2024 Outsider Loops. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}