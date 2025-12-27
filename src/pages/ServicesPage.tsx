import { Link } from "react-router-dom";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  GraduationCap,
  Target,
  Brain,
  Globe,
  ArrowRight,
  CheckCircle,
  Clock,
  Users,
  Award,
} from "lucide-react";

const services = [
  {
    id: "academic",
    icon: GraduationCap,
    title: "Academic Counselling",
    description: "Comprehensive academic guidance to help students excel in their educational journey.",
    features: [
      "Personalized learning path development",
      "Course and subject selection advice",
      "Study skills and time management coaching",
      "Exam preparation strategies",
      "Academic performance improvement plans",
      "Learning disability support",
    ],
    benefits: [
      { icon: Clock, label: "Flexible scheduling" },
      { icon: Users, label: "One-on-one sessions" },
      { icon: Award, label: "Certified counsellors" },
    ],
  },
  {
    id: "career",
    icon: Target,
    title: "Career Guidance",
    description: "Expert career counselling to help you discover and pursue your ideal professional path.",
    features: [
      "Career aptitude assessment",
      "Industry exploration workshops",
      "Resume and portfolio building",
      "Interview preparation",
      "Networking strategies",
      "Job search assistance",
    ],
    benefits: [
      { icon: Clock, label: "Industry experts" },
      { icon: Users, label: "Group workshops" },
      { icon: Award, label: "Career resources" },
    ],
  },
  {
    id: "mental-health",
    icon: Brain,
    title: "Mental Health Support",
    description: "Compassionate counselling to support emotional well-being and personal growth.",
    features: [
      "Stress and anxiety management",
      "Academic pressure coping strategies",
      "Self-esteem building",
      "Relationship counselling",
      "Mindfulness and relaxation techniques",
      "Crisis intervention support",
    ],
    benefits: [
      { icon: Clock, label: "Confidential sessions" },
      { icon: Users, label: "Licensed therapists" },
      { icon: Award, label: "Safe environment" },
    ],
  },
  {
    id: "study-abroad",
    icon: Globe,
    title: "Study Abroad",
    description: "Complete support for international education aspirations and applications.",
    features: [
      "University and program selection",
      "Application essay guidance",
      "Scholarship search assistance",
      "Visa application support",
      "Pre-departure orientation",
      "Cultural adaptation coaching",
    ],
    benefits: [
      { icon: Clock, label: "Partner universities" },
      { icon: Users, label: "Alumni network" },
      { icon: Award, label: "High success rate" },
    ],
  },
];

const pricingPlans = [
  {
    name: "Basic",
    price: "49",
    description: "Perfect for initial guidance",
    features: [
      "1 counselling session (60 min)",
      "Basic career assessment",
      "Email support",
      "Resource materials",
    ],
    popular: false,
  },
  {
    name: "Standard",
    price: "149",
    description: "Most popular choice",
    features: [
      "4 counselling sessions (60 min each)",
      "Comprehensive assessment",
      "Priority email support",
      "Personalized action plan",
      "Resource library access",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: "349",
    description: "Complete support package",
    features: [
      "10 counselling sessions (60 min each)",
      "All assessments included",
      "24/7 priority support",
      "Custom roadmap development",
      "Monthly progress reviews",
      "Parent consultation sessions",
    ],
    popular: false,
  },
];

export default function ServicesPage() {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative bg-gradient-hero py-20 md:py-28">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="text-gradient-primary">Services</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Comprehensive counselling services designed to support every aspect of your educational and personal development journey.
            </p>
          </div>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="py-20 md:py-28">
        <div className="container space-y-24">
          {services.map((service, index) => (
            <div
              key={service.id}
              id={service.id}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-3xl font-bold mb-4">{service.title}</h2>
                <p className="text-muted-foreground text-lg mb-6">{service.description}</p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-secondary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-4 mb-8">
                  {service.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted">
                      <benefit.icon className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium">{benefit.label}</span>
                    </div>
                  ))}
                </div>
                <Button size="lg" asChild>
                  <Link to="/contact">
                    Get Started
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </div>
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                  <service.icon className="h-32 w-32 text-primary/30" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 md:py-28 bg-muted/50">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-muted-foreground text-lg">
              Choose the plan that best fits your needs.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <Card
                key={index}
                variant="elevated"
                className={`relative ${plan.popular ? "border-primary border-2 shadow-lg" : ""}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                    Most Popular
                  </div>
                )}
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">${plan.price}</span>
                    <span className="text-muted-foreground">/package</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm">
                        <CheckCircle className="h-4 w-4 text-secondary shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full"
                    variant={plan.popular ? "default" : "outline"}
                    asChild
                  >
                    <Link to="/contact">Get Started</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Not Sure Which Service Is Right for You?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Book a free consultation and our team will help you find the perfect fit.
            </p>
            <Button size="lg" asChild>
              <Link to="/contact">
                Book Free Consultation
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
