import React from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, Check } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { services } from "./Services";

const ServiceDetails = () => {
  const { serviceId } = useParams();
  const { t } = useTranslation();
  
  const service = services.find(s => s.id === serviceId);
  
  if (!service) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">{t('services.notFound', 'Service Not Found')}</h2>
        <p className="mb-8 text-gray-600 dark:text-gray-300">
          {t('services.notFoundDescription', 'The service you are looking for does not exist or has been removed.')}
        </p>
        <Link to="/services">
          <Button>
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t('services.backToServices', 'Back to Services')}
          </Button>
        </Link>
      </div>
    );
  }
  
  // Mock data for service details
  const serviceDetails = {
    process: [
      "Initial Consultation",
      "Requirements Analysis",
      "Design and Planning",
      "Implementation",
      "Testing and Quality Assurance",
      "Deployment",
      "Maintenance and Support"
    ],
    pricing: [
      {
        name: "Basic",
        price: "$1,000",
        features: ["Core functionality", "Basic design", "30-day support"]
      },
      {
        name: "Standard",
        price: "$2,500",
        features: ["Advanced functionality", "Custom design", "90-day support", "SEO optimization"]
      },
      {
        name: "Premium",
        price: "$5,000+",
        features: ["Full-featured solution", "Premium design", "1-year support", "SEO optimization", "Performance optimization", "Regular updates"]
      }
    ],
    faqs: [
      {
        question: "How long does the process take?",
        answer: "The timeline varies depending on the complexity of the project. Simple projects can be completed in 2-4 weeks, while more complex ones may take 2-3 months."
      },
      {
        question: "Do you provide ongoing support?",
        answer: "Yes, we offer various support packages to ensure your service continues to run smoothly after launch."
      },
      {
        question: "Can you work with existing systems?",
        answer: "Absolutely! We can integrate with your existing systems or build new solutions from scratch."
      }
    ]
  };
  
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <Link to="/services" className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        {t('services.backToServices', 'Back to Services')}
      </Link>
      
      <div className="mb-12">
        <div className="text-6xl mb-6">{service.icon}</div>
        <h1 className="text-3xl font-bold mb-4">{service.title}</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
          {service.description}
        </p>
      </div>
      
      {/* Process Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">{t('services.process', 'Our Process')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceDetails.process.map((step, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mr-3">
                    <span className="font-bold text-blue-600 dark:text-blue-300">{index + 1}</span>
                  </div>
                  <h3 className="font-semibold">{step}</h3>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      
      {/* Pricing Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">{t('services.pricing', 'Pricing')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {serviceDetails.pricing.map((plan, index) => (
            <Card key={index} className={index === 1 ? "border-blue-500 dark:border-blue-400 border-2" : ""}>
              {index === 1 && (
                <div className="bg-blue-500 text-white text-center py-1 text-sm font-medium">
                  {t('services.mostPopular', 'Most Popular')}
                </div>
              )}
              <CardContent className="pt-6">
                <h3 className="font-semibold text-lg mb-2">{plan.name}</h3>
                <div className="text-3xl font-bold mb-4">{plan.price}</div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                      <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full">
                  {t('services.getStarted', 'Get Started')}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">{t('services.faq', 'Frequently Asked Questions')}</h2>
        <div className="space-y-4">
          {serviceDetails.faqs.map((faq, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <h3 className="font-semibold text-lg mb-2">{faq.question}</h3>
                <p className="text-gray-600 dark:text-gray-300">{faq.answer}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">{t('services.readyToStart', 'Ready to get started?')}</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
          {t('services.ctaDescription', 'Contact us today to discuss your project requirements and how we can help you achieve your goals.')}
        </p>
        <Button size="lg">
          {t('services.contactUs', 'Contact Us')}
        </Button>
      </section>
    </div>
  );
};

export default ServiceDetails; 