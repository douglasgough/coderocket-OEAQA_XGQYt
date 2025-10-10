import { Shield, Clock, Headphones } from 'lucide-react'
export default function LoginFooter() {
  return (
    <footer className="border-t border-gray-800 py-8 px-4 mt-12">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <Shield className="h-8 w-8 text-green-400 mx-auto" />
            <h3 className="font-semibold text-white">Secure Login</h3>
            <p className="text-sm text-gray-400">
              Your account is protected with industry-standard security
            </p>
          </div>
          <div className="space-y-2">
            <Clock className="h-8 w-8 text-blue-400 mx-auto" />
            <h3 className="font-semibold text-white">24/7 Access</h3>
            <p className="text-sm text-gray-400">
              Access your loops and projects anytime, anywhere
            </p>
          </div>
          <div className="space-y-2">
            <Headphones className="h-8 w-8 text-purple-400 mx-auto" />
            <h3 className="font-semibold text-white">Instant Access</h3>
            <p className="text-sm text-gray-400">
              Start creating music immediately after login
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