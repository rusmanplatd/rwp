import React from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, Check, Trophy } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { services } from "./Services";
import serviceDetails from "../data/serviceDetails";
import { Badge } from "./ui/badge";
import type { ServiceDetail, I18nServiceDetail, LegacyServiceDetail } from "../data/serviceDetails";

// Type guard to check if the service details use i18n
function isI18nServiceDetail(details: ServiceDetail): details is I18nServiceDetail {
  return 'processKeys' in details;
}

const ServiceDetails = () => {
  const { serviceSlug } = useParams<{ serviceSlug: string }>();
  const { t } = useTranslation();
  
  const service = services.find(s => s.slug === serviceSlug);
  const details = service ? serviceDetails[service.id] : undefined;
  
  if (!service) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">{t("services.notFound")}</h2>
        <p className="mb-8 text-gray-600 dark:text-gray-300">
          {t("services.notFoundDescription")}
        </p>
        <Link to="/services">
          <Button>
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t("services.backToServices")}
          </Button>
        </Link>
      </div>
    );
  }
  
  if (!details) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">{t("services.notFound")}</h2>
        <p className="mb-8 text-gray-600 dark:text-gray-300">
          {t("services.notFoundDescription")}
        </p>
        <Link to="/services">
          <Button>
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t("services.backToServices")}
          </Button>
        </Link>
      </div>
    );
  }
  
  // Check if the service has the new i18n structure
  const hasI18n = isI18nServiceDetail(details);
  
  // Suppress TypeScript errors with dynamic translation keys
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tDynamic = t as any;
  
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <Link to="/services" className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        {t("services.backToServices")}
      </Link>
      
      <div className="mb-12">
        <div className="text-6xl mb-6">{service.icon}</div>
        <h1 className="text-3xl font-bold mb-4">{tDynamic(service.titleKey)}</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
          {tDynamic(service.descriptionKey)}
        </p>
        <div className="flex flex-wrap gap-2 mb-6">
          {service.featuresKeys.map((featureKey, index) => (
            <Badge key={index} variant="outline" className="text-sm">{tDynamic(featureKey)}</Badge>
          ))}
        </div>
      </div>
      
      {/* Process Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">{t("services.process")}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hasI18n ? 
            // Use translation keys
            details.processKeys.map((key, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-center mb-2">
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mr-3">
                      <span className="font-bold text-blue-600 dark:text-blue-300">{index + 1}</span>
                    </div>
                    <h3 className="font-semibold">{tDynamic(key)}</h3>
                  </div>
                </CardContent>
              </Card>
            )) : 
            // Use direct text
            (details as LegacyServiceDetail).process.map((step, index) => (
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
            ))
          }
        </div>
      </section>
      
      {/* Benefits Section */}
      {(hasI18n ? details.benefitsKeys : (details as LegacyServiceDetail).benefits) && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">{t("services.benefits")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {hasI18n ?
              // Use translation keys
              details.benefitsKeys.map((key, index) => (
                <div key={index} className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-1" />
                  <p className="text-gray-600 dark:text-gray-300">{tDynamic(key)}</p>
                </div>
              )) :
              // Use direct text
              (details as LegacyServiceDetail).benefits.map((benefit, index) => (
                <div key={index} className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-1" />
                  <p className="text-gray-600 dark:text-gray-300">{benefit}</p>
                </div>
              ))
            }
          </div>
        </section>
      )}
      
      {/* Technologies Section */}
      {(hasI18n ? details.technologiesKeys : (details as LegacyServiceDetail).technologies) && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">{t("services.technologies")}</h2>
          <div className="flex flex-wrap gap-2">
            {hasI18n ?
              // Use translation keys
              details.technologiesKeys.map((key, index) => (
                <Badge key={index} variant="secondary" className="text-sm py-1 px-3">{tDynamic(key)}</Badge>
              )) :
              // Use direct text
              (details as LegacyServiceDetail).technologies.map((tech, index) => (
                <Badge key={index} variant="secondary" className="text-sm py-1 px-3">{tech}</Badge>
              ))
            }
          </div>
        </section>
      )}
      
      {/* Pricing Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">{t("services.pricing")}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {details.pricing.map((plan, index) => {
            // Use type assertion based on the hasI18n flag
            const i18nPlan = hasI18n ? plan as I18nServiceDetail['pricing'][0] : null;
            const legacyPlan = !hasI18n ? plan as LegacyServiceDetail['pricing'][0] : null;
            
            return (
              <Card key={index} className={index === 1 ? "border-blue-500 dark:border-blue-400 border-2" : ""}>
                {index === 1 && (
                  <div className="bg-blue-500 text-white text-center py-1 text-sm font-medium">
                    {t("services.mostPopular")}
                  </div>
                )}
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-2">
                    {hasI18n ? tDynamic(i18nPlan!.nameKey) : legacyPlan!.name}
                  </h3>
                  <div className="text-3xl font-bold mb-4">
                    {hasI18n ? tDynamic(i18nPlan!.priceKey) : legacyPlan!.price}
                  </div>
                  <ul className="space-y-2 mb-6">
                    {hasI18n ?
                      // Use translation keys
                      i18nPlan!.featureKeys.map((key, fIndex) => (
                        <li key={fIndex} className="flex items-start">
                          <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                          <span className="text-gray-600 dark:text-gray-300">{tDynamic(key)}</span>
                        </li>
                      )) :
                      // Use direct text
                      legacyPlan!.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-start">
                          <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                          <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                        </li>
                      ))
                    }
                  </ul>
                  <Button className="w-full">
                    {t("services.getStarted")}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
      
      {/* Case Studies Section */}
      {details.caseStudies && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">{t("services.caseStudies")}</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {details.caseStudies.map((study, index) => {
              // Use type assertion based on the hasI18n flag
              const i18nStudy = hasI18n ? study as I18nServiceDetail['caseStudies'][0] : null;
              const legacyStudy = !hasI18n ? study as LegacyServiceDetail['caseStudies'][0] : null;
              
              return (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <h3 className="font-semibold text-lg mb-2 flex items-center">
                      <Trophy className="h-5 w-5 text-yellow-500 mr-2" />
                      {hasI18n ? tDynamic(i18nStudy!.titleKey) : legacyStudy!.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {hasI18n ? tDynamic(i18nStudy!.descriptionKey) : legacyStudy!.description}
                    </p>
                    <h4 className="font-medium mb-2">{t("services.results")}:</h4>
                    <ul className="space-y-1">
                      {hasI18n ?
                        // Use translation keys
                        i18nStudy!.resultKeys.map((key, rIndex) => (
                          <li key={rIndex} className="flex items-start">
                            <Check className="h-4 w-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-600 dark:text-gray-300">{tDynamic(key)}</span>
                          </li>
                        )) :
                        // Use direct text
                        legacyStudy!.results.map((result, rIndex) => (
                          <li key={rIndex} className="flex items-start">
                            <Check className="h-4 w-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-600 dark:text-gray-300">{result}</span>
                          </li>
                        ))
                      }
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      )}
      
      {/* FAQ Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">{t("services.faq")}</h2>
        <div className="space-y-4">
          {details.faqs.map((faq, index) => {
            // Use type assertion based on the hasI18n flag
            const i18nFaq = hasI18n ? faq as I18nServiceDetail['faqs'][0] : null;
            const legacyFaq = !hasI18n ? faq as LegacyServiceDetail['faqs'][0] : null;
            
            return (
              <Card key={index}>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-2">
                    {hasI18n ? tDynamic(i18nFaq!.questionKey) : legacyFaq!.question}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {hasI18n ? tDynamic(i18nFaq!.answerKey) : legacyFaq!.answer}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">{t("services.readyToStart")}</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
          {t("services.ctaDescription")}
        </p>
        <Button size="lg">
          {t("services.contactUs")}
        </Button>
      </section>
    </div>
  );
};

export default ServiceDetails; 