import { Link } from "react-router-dom";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/common/ServiceCard";
import { TestimonialCard } from "@/components/common/TestimonialCard";
import { CourseCard } from "@/components/common/CourseCard";
import {
  GraduationCap,
  BookOpen,
  Users,
  Target,
  Brain,
  Globe,
  ArrowRight,
  CheckCircle,
  Play,
} from "lucide-react";

const services = [
  {
    title: "Academic Counselling",
    description: "Personalized guidance to help students excel in their academic journey.",
    icon: GraduationCap,
    href: "/services#academic",
    features: ["Course selection", "Study strategies", "Academic planning"],
  },
  {
    title: "Career Guidance",
    description: "Expert advice to help you discover and pursue your ideal career path.",
    icon: Target,
    href: "/services#career",
    features: ["Career assessment", "Industry insights", "Job preparation"],
  },
  {
    title: "Mental Health Support",
    description: "Compassionate counselling to support your emotional well-being.",
    icon: Brain,
    href: "/services#mental-health",
    features: ["Stress management", "Anxiety support", "Personal growth"],
  },
  {
    title: "Study Abroad",
    description: "Comprehensive support for your international education aspirations.",
    icon: Globe,
    href: "/services#study-abroad",
    features: ["University selection", "Application support", "Visa guidance"],
  },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "University Student",
    content: "EduCounsel helped me navigate my college applications with confidence. The counsellors were incredibly supportive and knowledgeable.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Michael Chen",
    role: "High School Graduate",
    content: "The career guidance I received was invaluable. I now have a clear direction for my future and the tools to achieve my goals.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Emily Rodriguez",
    role: "Parent",
    content: "As a parent, I appreciate how EduCounsel kept us involved while empowering our daughter to make her own decisions.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
  },
];

const featuredCourses = [
  {
    id: "1",
    title: "College Application Mastery",
    description: "Learn the secrets to crafting compelling college applications that stand out.",
    instructor: "Dr. Amanda Foster",
    duration: "8 weeks",
    students: 1250,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=225&fit=crop",
    category: "Academic",
  },
  {
    id: "2",
    title: "Career Discovery Workshop",
    description: "Explore various career paths and discover your true calling through guided exercises.",
    instructor: "Mark Williams",
    duration: "4 weeks",
    students: 890,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=225&fit=crop",
    category: "Career",
  },
  {
    id: "3",
    title: "Stress Management for Students",
    description: "Practical techniques to manage academic stress and maintain mental wellness.",
    instructor: "Dr. Lisa Park",
    duration: "6 weeks",
    students: 2100,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&h=225&fit=crop",
    category: "Wellness",
  },
];

const stats = [
  { value: "10,000+", label: "Students Helped" },
  { value: "500+", label: "Expert Counsellors" },
  { value: "95%", label: "Satisfaction Rate" },
  { value: "50+", label: "Partner Universities" },
];

export default function HomePage() {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative bg-gradient-hero py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.08),transparent_50%)]" />
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <span className="h-2 w-2 rounded-full bg-secondary animate-pulse" />
              Trusted by 10,000+ students worldwide
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Your Path to{" "}
              <span className="text-gradient-primary">Academic Excellence</span>{" "}
              Starts Here
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Professional education counselling and guidance to help you achieve your academic and career goals. Let our experts guide your journey to success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button variant="hero" size="xl" asChild>
                <Link to="/dashboard">
                  Get Started Free
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
              <Button variant="hero-outline" size="xl">
                <Play className="h-5 w-5 mr-2" />
                Watch Demo
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 md:mt-24">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl bg-card shadow-card animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <p className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-muted-foreground text-lg">
              Comprehensive counselling services tailored to support every aspect of your educational journey.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="py-20 md:py-28 bg-muted/50">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Programs</h2>
              <p className="text-muted-foreground text-lg max-w-xl">
                Explore our most popular courses designed by industry experts.
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/services">
                View All Programs
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course, index) => (
              <div
                key={course.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CourseCard {...course} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Why Choose EduCounsel?
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                We combine expertise, personalized attention, and proven methodologies to help students achieve their full potential.
              </p>
              <ul className="space-y-4">
                {[
                  "Certified and experienced counsellors",
                  "Personalized one-on-one guidance",
                  "Comprehensive career assessment tools",
                  "Partnership with top universities",
                  "Flexible online and in-person sessions",
                  "Ongoing support throughout your journey",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-secondary shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button className="mt-8" size="lg" asChild>
                <Link to="/about">
                  Learn More About Us
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=600&fit=crop"
                  alt="Team collaboration"
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-card max-w-[200px]">
                <p className="text-3xl font-bold text-primary">15+</p>
                <p className="text-sm text-muted-foreground">Years of Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-28 bg-muted/50">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Students Say</h2>
            <p className="text-muted-foreground text-lg">
              Hear from students and parents who have experienced our counselling services.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <TestimonialCard {...testimonial} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="relative rounded-2xl bg-primary p-8 md:p-12 lg:p-16 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,hsl(var(--primary-foreground)/0.1),transparent_50%)]" />
            <div className="relative max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                Ready to Start Your Journey?
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-8">
                Book a free consultation with our expert counsellors and take the first step towards your academic success.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-background text-foreground hover:bg-background/90"
                  asChild
                >
                  <Link to="/contact">
                    Book Free Consultation
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
