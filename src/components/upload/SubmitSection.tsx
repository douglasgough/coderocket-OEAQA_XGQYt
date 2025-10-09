import { Card, CardContent } from '../ui/card'
import { Button } from '../ui/button'
import { Checkbox } from '../ui/checkbox'
import { Upload, Save, Eye } from 'lucide-react'
export default function SubmitSection() {
  return (
    <Card className="bg-gray-900/50 border-gray-700">
      <CardContent className="p-6">
        <div className="space-y-6">
          {/* Terms and Conditions */}
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <Checkbox id="terms" className="mt-1" />
              <label htmlFor="terms" className="text-sm text-gray-300 leading-relaxed">
                I agree to the <a href="#" className="text-purple-400 hover:text-purple-300">Terms of Service</a> and confirm that I own all rights to the uploaded content or have proper licensing to distribute it.
              </label>
            </div>
            <div className="flex items-start space-x-3">
              <Checkbox id="copyright" className="mt-1" />
              <label htmlFor="copyright" className="text-sm text-gray-300 leading-relaxed">
                I confirm that this content does not infringe on any copyrights and is original work or properly licensed.
              </label>
            </div>
            <div className="flex items-start space-x-3">
              <Checkbox id="quality" className="mt-1" />
              <label htmlFor="quality" className="text-sm text-gray-300 leading-relaxed">
                I understand that all uploads are subject to quality review and may be rejected if they don't meet platform standards.
              </label>
            </div>
          </div>
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-gray-700">
            <Button variant="outline" className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-800">
              <Save className="mr-2 h-4 w-4" />
              Save as Draft
            </Button>
            <Button variant="outline" className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-800">
              <Eye className="mr-2 h-4 w-4" />
              Preview Upload
            </Button>
            <Button className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
              <Upload className="mr-2 h-4 w-4" />
              Submit for Review
            </Button>
          </div>
          {/* Upload Summary */}
          <div className="bg-gray-800/50 p-4 rounded-lg">
            <h4 className="font-medium text-white mb-2">Upload Summary</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-gray-400">Files:</span>
                <span className="text-white ml-2">3</span>
              </div>
              <div>
                <span className="text-gray-400">Total Size:</span>
                <span className="text-white ml-2">45.2 MB</span>
              </div>
              <div>
                <span className="text-gray-400">Est. Review:</span>
                <span className="text-white ml-2">24-48 hours</span>
              </div>
              <div>
                <span className="text-gray-400">Status:</span>
                <span className="text-yellow-400 ml-2">Ready to Submit</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}