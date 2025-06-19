import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ExternalLink } from "lucide-react";

// Define the type for service objects
export interface ServiceItem {
  id: string;
  slug: string;
  titleKey: string;
  descriptionKey: string;
  icon: string;
  featuresKeys: string[];
}

// Service data with translation keys
export const services: ServiceItem[] = [
  {
    id: "1",
    slug: "web-development",
    titleKey: "services.webDevelopment.title",
    descriptionKey: "services.webDevelopment.description",
    icon: "💻",
    featuresKeys: [
      "services.webDevelopment.features.responsive",
      "services.webDevelopment.features.custom",
      "services.webDevelopment.features.ecommerce",
      "services.webDevelopment.features.cms"
    ]
  },
  {
    id: "2",
    slug: "mobile-app-development",
    titleKey: "services.mobileDevelopment.title",
    descriptionKey: "services.mobileDevelopment.description",
    icon: "📱",
    featuresKeys: [
      "services.mobileDevelopment.features.ios",
      "services.mobileDevelopment.features.android",
      "services.mobileDevelopment.features.reactNative",
      "services.mobileDevelopment.features.flutter"
    ]
  },
  {
    id: "3",
    slug: "ui-ux-design",
    titleKey: "services.uiUxDesign.title",
    descriptionKey: "services.uiUxDesign.description",
    icon: "🎨",
    featuresKeys: [
      "services.uiUxDesign.features.wireframing",
      "services.uiUxDesign.features.prototyping",
      "services.uiUxDesign.features.userResearch",
      "services.uiUxDesign.features.visualDesign"
    ]
  },
  {
    id: "4",
    slug: "cloud-services",
    titleKey: "services.cloudServices.title",
    descriptionKey: "services.cloudServices.description",
    icon: "☁️",
    featuresKeys: [
      "services.cloudServices.features.aws",
      "services.cloudServices.features.azure",
      "services.cloudServices.features.gcp",
      "services.cloudServices.features.serverless"
    ]
  },
  {
    id: "5",
    slug: "devops",
    titleKey: "services.devOps.title",
    descriptionKey: "services.devOps.description",
    icon: "⚙️",
    featuresKeys: [
      "services.devOps.features.cicd",
      "services.devOps.features.containerization",
      "services.devOps.features.infrastructure",
      "services.devOps.features.monitoring"
    ]
  },
  {
    id: "6",
    slug: "data-analytics",
    titleKey: "services.dataAnalytics.title",
    descriptionKey: "services.dataAnalytics.description",
    icon: "📊",
    featuresKeys: [
      "services.dataAnalytics.features.dataVisualization",
      "services.dataAnalytics.features.reporting",
      "services.dataAnalytics.features.bigData",
      "services.dataAnalytics.features.machineLeaning"
    ]
  },
  {
    id: "7",
    slug: "ecommerce-solutions",
    titleKey: "services.ecommerce.title",
    descriptionKey: "services.ecommerce.description",
    icon: "🛒",
    featuresKeys: [
      "services.ecommerce.features.onlineStore",
      "services.ecommerce.features.paymentGateway",
      "services.ecommerce.features.inventory",
      "services.ecommerce.features.mobileCommerce"
    ]
  },
  {
    id: "8",
    slug: "seo-digital-marketing",
    titleKey: "services.seoMarketing.title",
    descriptionKey: "services.seoMarketing.description",
    icon: "📈",
    featuresKeys: [
      "services.seoMarketing.features.searchOptimization",
      "services.seoMarketing.features.contentStrategy",
      "services.seoMarketing.features.analytics",
      "services.seoMarketing.features.socialMedia"
    ]
  },
  {
    id: "9",
    slug: "content-management-systems",
    titleKey: "services.cms.title",
    descriptionKey: "services.cms.description",
    icon: "📝",
    featuresKeys: [
      "services.cms.features.wordpress",
      "services.cms.features.customCms",
      "services.cms.features.ecommerce",
      "services.cms.features.maintenance"
    ]
  },
  {
    id: "10",
    slug: "it-consulting",
    titleKey: "services.itConsulting.title",
    descriptionKey: "services.itConsulting.description",
    icon: "💼",
    featuresKeys: [
      "services.itConsulting.features.strategy",
      "services.itConsulting.features.systemAnalysis",
      "services.itConsulting.features.projectManagement",
      "services.itConsulting.features.training"
    ]
  },
  {
    id: "11",
    slug: "ai-ml",
    titleKey: "services.aiMl.title",
    descriptionKey: "services.aiMl.description",
    icon: "🤖",
    featuresKeys: [
      "services.aiMl.features.machineLearning",
      "services.aiMl.features.nlp",
      "services.aiMl.features.computerVision",
      "services.aiMl.features.dataScience"
    ]
  },
  {
    id: "12",
    slug: "cybersecurity",
    titleKey: "services.cybersecurity.title",
    descriptionKey: "services.cybersecurity.description",
    icon: "🔒",
    featuresKeys: [
      "services.cybersecurity.features.assessment",
      "services.cybersecurity.features.protection",
      "services.cybersecurity.features.monitoring",
      "services.cybersecurity.features.compliance"
    ]
  },
  {
    id: "13",
    slug: "blockchain-development",
    titleKey: "services.blockchain.title",
    descriptionKey: "services.blockchain.description",
    icon: "⛓️",
    featuresKeys: [
      "services.blockchain.features.smartContracts",
      "services.blockchain.features.dapps",
      "services.blockchain.features.tokenization",
      "services.blockchain.features.web3Integration"
    ]
  },
  {
    id: "14",
    slug: "ar-vr-development",
    titleKey: "services.arVr.title",
    descriptionKey: "services.arVr.description",
    icon: "🥽",
    featuresKeys: [
      "services.arVr.features.augmentedReality",
      "services.arVr.features.virtualReality",
      "services.arVr.features.interactiveExperiences",
      "services.arVr.features.3dModeling"
    ]
  },
  {
    id: "15",
    slug: "iot-solutions",
    titleKey: "services.iot.title",
    descriptionKey: "services.iot.description",
    icon: "🔌",
    featuresKeys: [
      "services.iot.features.deviceManagement",
      "services.iot.features.sensorIntegration",
      "services.iot.features.dataCollection",
      "services.iot.features.remoteMonitoring"
    ]
  },
  {
    id: "16",
    slug: "business-intelligence",
    titleKey: "services.businessIntelligence.title",
    descriptionKey: "services.businessIntelligence.description",
    icon: "📊",
    featuresKeys: [
      "services.businessIntelligence.features.dataWarehouse",
      "services.businessIntelligence.features.dashboards",
      "services.businessIntelligence.features.reporting",
      "services.businessIntelligence.features.dataVisualization"
    ]
  },
  {
    id: "17",
    slug: "enterprise-software",
    titleKey: "services.enterpriseSoftware.title",
    descriptionKey: "services.enterpriseSoftware.description",
    icon: "🏢",
    featuresKeys: [
      "services.enterpriseSoftware.features.customSolutions",
      "services.enterpriseSoftware.features.systemIntegration",
      "services.enterpriseSoftware.features.workflowAutomation",
      "services.enterpriseSoftware.features.legacyModernization"
    ]
  },
  {
    id: "18",
    slug: "quality-assurance",
    titleKey: "services.qualityAssurance.title",
    descriptionKey: "services.qualityAssurance.description",
    icon: "✅",
    featuresKeys: [
      "services.qualityAssurance.features.manualTesting",
      "services.qualityAssurance.features.automatedTesting",
      "services.qualityAssurance.features.performanceTesting",
      "services.qualityAssurance.features.securityTesting"
    ]
  },
  {
    id: "19",
    slug: "staff-augmentation",
    titleKey: "services.staffAugmentation.title",
    descriptionKey: "services.staffAugmentation.description",
    icon: "👥",
    featuresKeys: [
      "services.staffAugmentation.features.dedicatedTeams",
      "services.staffAugmentation.features.skillGapFilling",
      "services.staffAugmentation.features.projectScaling",
      "services.staffAugmentation.features.expertConsulting"
    ]
  },
  {
    id: "20",
    slug: "digital-transformation",
    titleKey: "services.digitalTransformation.title",
    descriptionKey: "services.digitalTransformation.description",
    icon: "🔄",
    featuresKeys: [
      "services.digitalTransformation.features.strategyDevelopment",
      "services.digitalTransformation.features.processReengineering",
      "services.digitalTransformation.features.technologyModernization",
      "services.digitalTransformation.features.changeManagement"
    ]
  }
];

const Services = () => {
  const { t } = useTranslation();
  
  // Use dynamic translation to handle dynamic keys
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tDynamic = t as any;
  
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Services Section */}
      <section id="services" className="mb-16 animate-slideUpFadeIn" style={{ animationDelay: "0.4s" }}>
        <h2 className="text-2xl font-bold mb-6">{t("services.title")}</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          {t("services.description")}
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card key={service.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{tDynamic(service.titleKey)}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{tDynamic(service.descriptionKey)}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {service.featuresKeys.map((featureKey, index) => (
                    <Badge key={index} variant="outline">{tDynamic(featureKey)}</Badge>
                  ))}
                </div>
                <Link 
                  to={`/services/${service.slug}`} 
                  className="text-blue-600 dark:text-blue-400 flex items-center text-sm hover:underline"
                >
                  {t("services.learnMore")} <ExternalLink className="ml-1 h-3 w-3" />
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