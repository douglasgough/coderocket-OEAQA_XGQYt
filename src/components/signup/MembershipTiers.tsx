import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Check, Star, Crown, Zap } from 'lucide-react'
const membershipPlans = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for getting started',
    icon: Zap,
    iconColor: 'text-blue-400',
    popular: false,
    features: [
      '5 downloads per month',
      'Basic quality loops',
      'Community access',
      'Standard support',
      'Personal use license'
    ]
  },
  {
    id: 'producer',
    name: 'Producer',
    price: '$19',
    period: 'per month',
    description: 'For serious music creators',
    icon: Star,
    iconColor: 'text-purple-400',
    popular: true,
    features: [
      'Unlimited downloads',
      'High quality loops',
      'Exclusive content',
      'Priority support',
      'Commercial license',
      'Early access to new releases',
      'Advanced search filters'
    ]
  },
  {
    id: 'studio',
    name: 'Studio',
    price: '$49',
    period: 'per month',
    description: 'Professional studio solution',
    icon: Crown,
    iconColor: 'text-yellow-400',
    popular: false,
    features: [
      'Everything in Producer',
      'Stems & multitracks',
      'Custom loop requests',
      '1-on-1 producer sessions',
      'White-label licensing',
      'API access',
      'Team collaboration tools',
      'Priority queue processing'
    ]
  }
]
interface MembershipTiersProps {
  onPlanSelect?: (planId: string) => void
}
export default function MembershipTiers({ onPlanSelect }: MembershipTiersProps) {
  const [selectedPlan, setSelectedPlan] = useState('producer')
  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId)
    onPlanSelect?.(planId)
  }
  return (
    <div className="space-y-6">
      <div className="text-center lg:text-left">
        <h2 className="text-3xl font-bold text-white mb-4">Choose Your Plan</h2>
        <p className="text-gray-400">
          Select the membership tier that best fits your creative needs. You can upgrade or downgrade at any time.
        </p>
      </div>
      <div className="space-y-4">
        {membershipPlans.map((plan) => {
          const Icon = plan.icon
          const isSelected = selectedPlan === plan.id
          return (
            <Card 
              key={plan.id}
              className={`cursor-pointer transition-all duration-300 ${
                isSelected 
                  ? 'bg-purple-900/30 border-purple-500 ring-2 ring-purple-500/50' 
                  : 'bg-gray-900/50 border-gray-700 hover:bg-gray-800/50 hover:border-gray-600'
              }`}
              onClick={() => handlePlanSelect(plan.id)}
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Icon className={`h-6 w-6 ${plan.iconColor}`} />
                    <div>
                      <CardTitle className="text-xl text-white">{plan.name}</CardTitle>
                      <p className="text-sm text-gray-400">{plan.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-baseline">
                      <span className="text-2xl font-bold text-white">{plan.price}</span>
                      <span className="text-gray-400 ml-1 text-sm">/{plan.period.split(' ')[0]}</span>
                    </div>
                    {plan.popular && (
                      <Badge className="bg-purple-600 text-white mt-1">
                        Most Popular
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                {isSelected && (
                  <div className="mt-4 p-3 bg-purple-900/20 border border-purple-700/50 rounded-lg">
                    <p className="text-sm text-purple-300 text-center">
                      ✓ Selected Plan
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
      <div className="text-center">
        <p className="text-sm text-gray-500">
          All plans include a 14-day free trial. Cancel anytime.
        </p>
      </div>
    </div>
  )
}