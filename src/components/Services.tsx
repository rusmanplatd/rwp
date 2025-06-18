import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ExternalLink } from "lucide-react";

// Service data
export const services = [
  {
    id: "1",
    title: "Web Development",
    description: "Custom web application development using modern frameworks and technologies.",
    icon: "💻",
    features: ["Responsive Design", "Frontend Development", "Backend Integration", "API Development"]
  },
  {
    id: "2",
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications for iOS and Android.",
    icon: "📱",
    features: ["iOS Development", "Android Development", "React Native", "Flutter"]
  },
  {
    id: "3",
    title: "UI/UX Design",
    description: "User-centered design solutions that enhance user experience and engagement.",
    icon: "🎨",
    features: ["Wireframing", "Prototyping", "User Research", "Visual Design"]
  }
];

const Services = () => {
  const { t } = useTranslation();
  
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Services Section */}
      <section id="services" className="mb-16 animate-slideUpFadeIn" style={{ animationDelay: "0.4s" }}>
        <h2 className="text-2xl font-bold mb-6">{t('services.title', 'My Services')}</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          {t('services.description', 'Professional services I offer to help businesses and individuals achieve their goals.')}
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card key={service.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{service.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {service.features.map((feature, index) => (
                    <Badge key={index} variant="outline">{feature}</Badge>
                  ))}
                </div>
                <Link 
                  to={`/services/${service.id}`} 
                  className="text-blue-600 dark:text-blue-400 flex items-center text-sm hover:underline"
                >
                  Learn more <ExternalLink className="ml-1 h-3 w-3" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services; 