import React from 'react'
import { Link } from 'react-router-dom'
import { AppShell } from '../components/AppShell'
import { Play, Upload, Wand2, Share2, Star, ArrowRight, Check } from 'lucide-react'

export function LandingPage() {
  const features = [
    {
      icon: Upload,
      title: 'Batch Upload & Tagging',
      description: 'Upload multiple drawings at once and organize them with smart tagging for easy discovery.'
    },
    {
      icon: Wand2,
      title: 'Pre-set Animation Templates',
      description: 'Choose from professional animation templates - no animation experience required.'
    },
    {
      icon: Share2,
      title: 'Social Media Ready',
      description: 'Export in perfect formats for Instagram, TikTok, Twitter, and more platforms.'
    }
  ]

  const pricingTiers = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: [
        '5 animations per month',
        '100MB storage',
        'Basic templates',
        'Standard exports'
      ],
      cta: 'Get Started',
      popular: false
    },
    {
      name: 'Pro',
      price: '$10',
      period: 'month',
      features: [
        'Unlimited animations',
        '10GB storage',
        'All premium templates',
        'HD exports',
        'Priority support'
      ],
      cta: 'Start Pro Trial',
      popular: true
    },
    {
      name: 'Creator',
      price: '$25',
      period: 'month',
      features: [
        'Everything in Pro',
        '100GB storage',
        'Exclusive templates',
        '4K exports',
        'Custom branding',
        'API access'
      ],
      cta: 'Go Creator',
      popular: false
    }
  ]

  return (
    <AppShell>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Turn your drawings into{' '}
              <span className="text-primary">shareable animations</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Upload your artwork, choose an animation style, and create engaging content 
              for social media in minutes. No animation skills required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard" className="btn-primary text-lg px-8 py-4">
                Start Creating Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <button className="btn-secondary text-lg px-8 py-4">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything you need to animate your art
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From upload to export, we've streamlined every step of the animation process.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Create animations in 4 simple steps
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Upload', desc: 'Drag and drop your drawings' },
              { step: '02', title: 'Organize', desc: 'Tag and arrange your artwork' },
              { step: '03', title: 'Animate', desc: 'Choose a template and customize' },
              { step: '04', title: 'Share', desc: 'Export for any platform' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Choose your plan
            </h2>
            <p className="text-xl text-gray-600">
              Start free, upgrade when you're ready to do more.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingTiers.map((tier, index) => (
              <div
                key={index}
                className={`card relative ${
                  tier.popular
                    ? 'border-2 border-primary shadow-lg scale-105'
                    : 'border border-gray-200'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold">{tier.price}</span>
                    <span className="text-gray-600">/{tier.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="h-5 w-5 text-accent mr-3 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 px-6 rounded-md font-semibold transition-colors ${
                    tier.popular
                      ? 'bg-primary text-white hover:opacity-90'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {tier.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to bring your drawings to life?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of creators who are already making stunning animations with CanvasFlow.
          </p>
          <Link to="/dashboard" className="bg-white text-primary px-8 py-4 rounded-md font-semibold text-lg hover:opacity-90 transition-opacity">
            Start Creating Now
          </Link>
        </div>
      </section>
    </AppShell>
  )
}