import { Link } from "react-router-dom";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Target,
  Heart,
  Award,
  Users,
  GraduationCap,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const team = [
  {
    name: "Dr. Amanda Foster",
    role: "Academic Director",
    bio: "20+ years in education counselling",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "Mark Williams",
    role: "Career Counsellor",
    bio: "Former HR Director at Fortune 500",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "Dr. Lisa Park",
    role: "Mental Health Specialist",
    bio: "Licensed Clinical Psychologist",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "James Chen",
    role: "Study Abroad Advisor",
    bio: "Helped 500+ students study abroad",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
  },
];

const values = [
  {
    icon: Target,
    title: "Student-Centered",
    description: "Every decision we make is guided by what's best for our students' success.",
  },
  {
    icon: Heart,
    title: "Compassion",
    description: "We approach every student with empathy and genuine care for their well-being.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for the highest standards in our counselling services.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We work together with students, parents, and educators as partners.",
  },
];

const milestones = [
  { year: "2008", event: "Founded with a mission to transform education counselling" },
  { year: "2012", event: "Expanded services to include career guidance" },
  { year: "2016", event: "Launched mental health support programs" },
  { year: "2019", event: "Opened international study abroad division" },
  { year: "2022", event: "Reached 10,000 students milestone" },
  { year: "2024", event: "Expanded to online platform for global reach" },
];

export default function AboutPage() {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative bg-gradient-hero py-20 md:py-28">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Empowering Students to Reach Their{" "}
              <span className="text-gradient-primary">Full Potential</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Since 2008, EduCounsel has been dedicated to providing exceptional education counselling services, helping thousands of students navigate their academic and career journeys.
            </p>
            <Button size="lg" asChild>
              <Link to="/contact">
                Get in Touch
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-muted-foreground text-lg mb-6">
                To provide accessible, personalized, and professional education counselling that empowers students to make informed decisions about their academic and career paths.
              </p>
              <p className="text-muted-foreground mb-8">
                We believe every student has unique potential. Our role is to help uncover that potential and provide the guidance needed to achieve their goals, regardless of their background or circumstances.
              </p>
              <ul className="space-y-3">
                {[
                  "Personalized guidance for every student",
                  "Evidence-based counselling methodologies",
                  "Holistic approach to student success",
                  "Continuous support throughout the journey",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-secondary shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=400&fit=crop"
                alt="Students in counselling session"
                className="rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-28 bg-muted/50">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-muted-foreground text-lg">
              The principles that guide everything we do.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} variant="elevated" className="text-center">
                <CardContent className="p-6">
                  <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 md:py-28">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-muted-foreground text-lg">
              Expert counsellors dedicated to your success.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <Card key={index} variant="interactive" className="overflow-hidden">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <CardContent className="p-5 text-center">
                  <h3 className="font-semibold text-lg">{member.name}</h3>
                  <p className="text-sm text-primary font-medium">{member.role}</p>
                  <p className="text-sm text-muted-foreground mt-2">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 md:py-28 bg-muted/50">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Journey</h2>
            <p className="text-muted-foreground text-lg">
              Key milestones in our mission to transform education counselling.
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-0.5" />
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`relative flex items-center gap-6 mb-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"} pl-12 md:pl-0`}>
                    <span className="text-sm font-bold text-primary">{milestone.year}</span>
                    <p className="text-muted-foreground">{milestone.event}</p>
                  </div>
                  <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 h-4 w-4 rounded-full bg-primary border-4 border-background" />
                  <div className="hidden md:block flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <GraduationCap className="h-16 w-16 mx-auto text-primary mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Connect with our team of experts and take the first step towards achieving your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/contact">Book a Consultation</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/services">Explore Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
