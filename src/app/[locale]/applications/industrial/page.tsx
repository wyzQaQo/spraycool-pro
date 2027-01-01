import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildPageMetadata, seo } from "@/lib/page-metadata";
import { Link } from "@/i18n/navigation";
import ProductTail from "@/components/seo/ProductTail";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FAQSection from "@/components/sections/FAQSection";
import {
  Factory, ArrowRight, CheckCircle, HardHat, CloudFog, Warehouse,
  Cpu, ShieldCheck, Drop, Gauge, DeviceMobile, Timer, SlidersHorizontal, WifiHigh,
  Fan, Wrench, Thermometer, Mountains,
} from "@phosphor-icons/react/dist/ssr";
import FadeContent from "@/components/effects/FadeContent";
import Magnet from "@/components/effects/Magnet";
import SpotlightCard from "@/components/effects/SpotlightCard";
import CountUp from "@/components/effects/CountUp";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  // Was a hard-coded English literal, so /ar, /es and /fr served English titles
  // and descriptions. The copy now lives in the `seo` namespace of each catalog.
  const { t } = seo(locale);
  return buildPageMetadata({
    locale,
    path: "/applications/industrial",
    title: t.appIndustrialTitle,
    description: t.appIndustrialDesc,
  });
}

const stats_ = (t: any) => [
  { value: "90%", label: "Dust Reduction", sub: t("verifiedOnSite") },
  { value: "3-10m", label: "Pole Height", sub: t("fullyCustomizable") },
  { value: "360°", label: "Rotation", sub: t("stepperMotorDriven") },
  { value: "OSHA", label: "Compliant", sub: t("meetsSafetyStandards") },
];

const coreAdvantages_ = (t: any) => [
  { icon: ShieldCheck, title: "IP65 Dust & Waterproof", desc: t("allWeatherIndustrialProtection") },
  { icon: Cpu, title: t("pureCopperMotor"), desc: t("nationalStandardCopperWire") },
  { icon: WifiHigh, title: t("multiModeControl"), desc: t("manualWirelessRemoteMobile") },
  { icon: Timer, title: t("smartScheduling"), desc: t("freelySetSprayTime") },
  { icon: Gauge, title: t("variableFrequency"), desc: t("precisePressureRegulationWith") },
  { icon: Drop, title: t("autoWaterManagement"), desc: t("autoRefillAutoShut") },
  { icon: Fan, title: t("360RotatingNozzle"), desc: t("stepperMotorPrecisionWith") },
  { icon: Wrench, title: t("stainlessSteelTank"), desc: t("thickenedSsTankWith") },
];

const controlModes_ = (t: any) => [
  { label: t("manualControl"), desc: t("directOnSiteOperation") },
  { label: t("wirelessRemote"), desc: t("remoteControlWithinRange") },
  { label: t("mobileApp"), desc: t("smartphoneRemoteControlAnywhere") },
  { label: t("pLCTouchscreen"), desc: t("intelligentAutomationSystem") },
];

const projects_ = (t: any) => [
  { location: t("henanProvince"), type: t("municipalRoadDustControl"), image: "/images/industrial/fog-pole-road.webp" },
  { location: t("xiAnWeiyangDistrict"), type: t("urbanConstructionDustSuppression"), image: "/images/industrial/fog-cannon-hero.webp" },
  { location: t("guangAnCity"), type: t("cityWideMistingNetwork"), image: "/images/industrial/dust-suppression-site.webp" },
  { location: "Xingtai, Hebei", type: t("municipalRoadProject"), image: "/images/industrial/pump-host-cabinet.webp" },
  { location: "Chengdu", type: "Old City Reconstruction", image: "/images/products/mg-industrial-factory-mist.webp" },
  { location: t("miningCoalYard"), type: t("heavyDustSuppression"), image: "/images/industrial/industrial-motor-pump.webp" },
];

const configurations_ = (t: any) => [
  { label: "1 Host → 1 Pole", desc: t("entryLevelSetupFor") },
  { label: "1 Host → 2 Poles", desc: t("midScaleCoverageSolution") },
  { label: "1 Host → 3 Poles", desc: t("largeAreaDustSuppression") },
  { label: "1 Host → 4 Poles", desc: t("maximumCoverageNetwork") },
];

export default async function IndustrialPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const tz = await getTranslations({ locale, namespace: "resid2.industrial" });
  const tc = await getTranslations({ locale, namespace: "pages.applications.industrial" });
  const tx = await getTranslations({ locale, namespace: "jx.industrial" });
  const tf = await getTranslations({ locale, namespace: "libfaq.industrial" });
  // Built from the catalog: the shared English array rendered verbatim
  // on /ar, /es and /fr under a translated heading.
  const faqs = Array.from({ length: 4 }, (_, i) => ({
    question: tf(`q${i + 1}`),
    answer: tf(`a${i + 1}`),
  }));
  const stats = stats_(tc);
  const coreAdvantages = coreAdvantages_(tc);
  const controlModes = controlModes_(tc);
  const projects = projects_(tc);
  const configurations = configurations_(tc);
  setRequestLocale(locale);
  const h1 = await getTranslations({ locale, namespace: "applications.h1" });

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-deep-950 pt-24 pb-20">

        {/* ===== HERO SECTION ===== */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-mesh" />
          <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 relative">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left: Text */}
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/20 bg-amber-500/5 text-amber-400 text-xs font-medium tracking-wider mb-6">
                  <Factory size={14} weight="fill" />{tx("iNDUSTRIALDustSuppression")}</div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-6 leading-tight">{h1("industrial")}</h1>
                <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-xl">{tx("industrialGradeDustSuppression")}<ProductTail picks={["mg-industrial-complete", "mg-pro-1500"]} /></p>
                <div className="flex flex-wrap gap-4">
                  <Magnet magnetStrength={4}>
                    <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-spray-500 text-black font-semibold hover:bg-spray-400 transition-colors">{tz("requestAQuote")}<ArrowRight size={18} weight="bold" />
                    </Link>
                  </Magnet>
                  <Magnet magnetStrength={3}>
                    <Link href="#projects" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-spray-500/30 text-spray-400 font-medium hover:bg-spray-500/10 transition-colors">{tx("viewRealProjects")}</Link>
                  </Magnet>
                </div>
              </div>
              {/* Right: Hero Videos */}
              <div className="space-y-4">
                <div className="relative rounded-2xl overflow-hidden border border-spray-500/10 shadow-2xl bg-deep-900">
                  <video
                    className="w-full h-auto object-cover"
                    controls
                    preload="metadata"
                    poster="/images/industrial/fog-cannon-hero.webp"
                  >
                    <source src="/videos/industrial/demo-road.mp4" type="video/mp4" />{tx("yourBrowserDoesNot")}</video>
                </div>
                <div className="relative rounded-2xl overflow-hidden border border-spray-500/10 shadow-2xl bg-deep-900">
                  <video
                    className="w-full h-auto object-cover"
                    controls
                    preload="metadata"
                    poster="/images/industrial/rotating-nozzle-head.webp"
                  >
                    <source src="/videos/industrial/demo-nozzle.mp4" type="video/mp4" />{tx("yourBrowserDoesNot")}</video>
                </div>
              </div>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
              {stats.map((s) => (
                <div key={s.label} className="glass-card-strong rounded-2xl p-6 text-center">
                  <div className="text-3xl font-bold text-amber-400 mb-1">{s.value}</div>
                  <div className="text-white text-sm font-medium">{s.label}</div>
                  <div className="text-gray-500 text-xs mt-0.5">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== HERO BANNER ===== */}
        <section className="max-w-7xl mx-auto px-6 pb-8">
          <div className="relative rounded-3xl overflow-hidden border border-spray-500/10 shadow-2xl">
            <Image
              src="/images/industrial/fog-cannon-hero.webp"
              alt={tc("industrialHighPressureFog")}
              width={1400}
              height={500}
              className="w-full h-auto object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-950/40 via-transparent to-transparent pointer-events-none" />
          </div>
        </section>

        {/* ===== PRODUCT SYSTEM OVERVIEW ===== */}
        <section className="max-w-7xl mx-auto px-6 pt-12 pb-20">
          <FadeContent blur className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-spray-500/10 text-spray-400 text-xs font-medium mb-4">
              <Wrench size={14} />{tx("sYSTEMOverview")}</div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-white mb-4">{tx("intelligentHighPressureSpray")}</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">{tx("integratedHostUnitWith")}<ProductTail picks={["mg-iot-hub", "mg-nozzle-c150"]} lead="start" /></p>
          </FadeContent>

          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Main System Image */}
            <div className="relative rounded-2xl overflow-hidden border border-spray-500/10">
              <Image
                src="/images/industrial/dust-suppression-site.webp"
                alt={tc("100CoolingIntelligentHighVoltage")}
                width={700}
                height={500}
                className="w-full h-auto object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-deep-950/90 to-transparent">
                <p className="text-white text-sm font-medium">{tx("outdoorRoadInstallationControl")}</p>
              </div>
            </div>
            {/* Host Unit Images */}
            <div className="space-y-6">
              <div className="relative rounded-2xl overflow-hidden border border-spray-500/10">
                <Image
                  src="/images/industrial/pump-host-cabinet.webp"
                  alt={tc("portableAllInOne")}
                  width={700}
                  height={350}
                  className="w-full h-auto object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-deep-950/90 to-transparent">
                  <p className="text-white text-sm font-medium">{tx("portableAllInOne")}</p>
                </div>
              </div>
              <div className="relative rounded-2xl overflow-hidden border border-spray-500/10">
                <Image
                  src="/images/products/mg-iot-hub-controller.webp"
                  alt={tc("100CoolingIntelligentHighVoltage2")}
                  width={700}
                  height={350}
                  className="w-full h-auto object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-deep-950/90 to-transparent">
                  <p className="text-white text-sm font-medium">{tx("integratedSmartHostApp")}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== CORE ADVANTAGES ===== */}
        <section className="bg-deep-900/50 py-20">
          <div className="max-w-7xl mx-auto px-6">
            <FadeContent blur className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-medium mb-4">
                <ShieldCheck size={14} />{tx("15CoreAdvantages")}</div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-white mb-4">{tx("builtToughForIndustrial")}</h2>
              <p className="text-gray-400 max-w-2xl mx-auto">{tx("everyComponentEngineeredFor")}</p>
            </FadeContent>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {coreAdvantages.map((adv) => (
                <SpotlightCard key={adv.title} className="glass-card rounded-xl p-5 hover:border-spray-500/30 transition-colors group">
                  <adv.icon size={28} className="text-amber-400 mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="text-white font-semibold text-sm mb-1">{adv.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{adv.desc}</p>
                </SpotlightCard>
              ))}
            </div>

            {/* 15 Advantages Infographic */}
            <div className="mt-10 relative rounded-2xl overflow-hidden border border-spray-500/10">
              <Image
                src="/images/products/mg-industrial-factory-mist.webp"
                alt={tc("15CoreAdvantagesInfographic")}
                width={1200}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </section>

        {/* ===== TECHNICAL SPECIFICATIONS ===== */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Pole Heights */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-spray-500/10 text-spray-400 text-xs font-medium mb-4">
                <Gauge size={14} />{tx("cUSTOMIZABLEHeights")}</div>
              <h2 className="text-3xl font-bold tracking-tighter text-white mb-4">{tx("310MeterPole")}</h2>
              <p className="text-gray-400 mb-6">{tx("standard6MeterFog")}</p>
              <div className="relative rounded-2xl overflow-hidden border border-spray-500/10 mb-6">
                <Image
                  src="/images/industrial/fog-pole-road.webp"
                  alt={tc("100CoolingIndustrialFogPile")}
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="flex flex-wrap gap-3">
                {["3m", "4m", "5m", tz("6mStandard"), "8m", "10m"].map((h) => (
                  <span key={h} className="px-4 py-2 rounded-lg glass-card text-spray-400 text-sm font-medium">
                    {h}
                  </span>
                ))}
              </div>
            </div>

            {/* Configurations */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-medium mb-4">
                <SlidersHorizontal size={14} />{tx("fLEXIBLEConfiguration")}</div>
              <h2 className="text-3xl font-bold tracking-tighter text-white mb-4">{tx("oneHostMultiplePoles")}</h2>
              <p className="text-gray-400 mb-6">{tx("scaleFromASingle")}</p>
              <div className="relative rounded-2xl overflow-hidden border border-spray-500/10 mb-6">
                <Image
                  src="/images/products/mg-pro-1500-detail.webp"
                  alt={tc("100CoolingOneIndustrialHost")}
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {configurations.map((c) => (
                  <div key={c.label} className="glass-card rounded-xl p-4">
                    <div className="text-amber-400 font-bold text-sm mb-1">{c.label}</div>
                    <div className="text-gray-500 text-xs">{c.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== 360° ROTATING NOZZLE ===== */}
        <section className="bg-deep-900/50 py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-spray-500/10 text-spray-400 text-xs font-medium mb-4">
                  <Fan size={14} />{tx("pRECISIONEngineering")}</div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-white mb-4">{tx("360RotatingNozzleWith")}</h2>
                <p className="text-gray-400 mb-6">{tx("stepperMotorDrivenPrecision")}</p>
                <div className="space-y-3">
                  {[
                    tc("stepperMotorForPrecision"),
                    tc("0360SelfAdjustable"),
                    tc("stainlessSteelDustCover"),
                    tc("highPressureSprayWith"),
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle size={18} weight="fill" className="text-spray-400 shrink-0" />
                      <span className="text-gray-300 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid gap-4">
                <div className="relative rounded-2xl overflow-hidden border border-spray-500/10">
                  <Image
                    src="/images/industrial/rotating-nozzle-head.webp"
                    alt={tc("360DegreeRotatingNozzle")}
                    width={600}
                    height={350}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="relative rounded-2xl overflow-hidden border border-spray-500/10">
                  <Image
                    src="/images/products/mg-nozzle-c150-nozzle.webp"
                    alt={tc("100Cooling360DegreeRotating")}
                    width={600}
                    height={350}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== CONTROL SYSTEMS ===== */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-spray-500/10 text-spray-400 text-xs font-medium mb-4">
              <DeviceMobile size={14} />{tx("sMARTControl")}</div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-white mb-4">{tx("fourControlModesFull")}</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">{tx("fromManualOnSite")}</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-center mb-12">
            {/* Control Spec Image */}
            <div className="relative rounded-2xl overflow-hidden border border-spray-500/10">
              <Image
                src="/images/products/mg-iot-hub-controller.webp"
                alt={tc("360DegreeRotatingNozzle2")}
                width={600}
                height={500}
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Touch Screen */}
            <div className="space-y-6">
              <div className="relative rounded-2xl overflow-hidden border border-spray-500/10">
                <Image
                  src="/images/industrial/pump-host-cabinet.webp"
                  alt={tc("pLCIntelligentTouchScreen")}
                  width={600}
                  height={350}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {controlModes.map((mode) => (
                  <div key={mode.label} className="glass-card rounded-xl p-4 border-l-2 border-l-spray-500">
                    <div className="text-white font-semibold text-sm mb-1">{mode.label}</div>
                    <div className="text-gray-500 text-xs">{mode.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== PREMIUM COMPONENTS ===== */}
        <section className="bg-deep-900/50 py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-medium mb-4">
                <Cpu size={14} />{tx("pREMIUMComponents")}</div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-white mb-4">{tx("qualityYouCanSee")}</h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Copper Motor */}
              <div className="glass-card-strong rounded-2xl overflow-hidden border-spray-500/10">
                <div className="relative">
                  <Image
                    src="/images/industrial/industrial-motor-pump.webp"
                    alt={tc("allCopperMotorPowerful")}
                    width={600}
                    height={350}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{tx("allCopperMotor")}</h3>
                  <p className="text-gray-400 text-sm mb-4">{tx("newNationalStandardCopper")}</p>
                  <div className="flex flex-wrap gap-2">
                    {[tc("bareCopperWire"), tc("silentBearing"), tc("highTempProtection")].map((tag) => (
                      <span key={tag} className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mining Spec */}
              <div className="glass-card-strong rounded-2xl overflow-hidden border-spray-500/10">
                <div className="relative">
                  <Image
                    src="/images/industrial/dust-suppression-site.webp"
                    alt={tc("industrialFogPilePole")}
                    width={600}
                    height={350}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{tx("miningCoalYardReady")}</h3>
                  <p className="text-gray-400 text-sm mb-4">{tx("standard6mPolesWith")}</p>
                  <div className="flex flex-wrap gap-2">
                    {[tz("6mStandard2"), tz("8mOption"), tz("10mOption"), tc("miningGrade")].map((tag) => (
                      <span key={tag} className="px-3 py-1 rounded-full bg-spray-500/10 text-spray-400 text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== REAL PROJECTS ===== */}
        <section id="projects" className="max-w-7xl mx-auto px-6 py-20">
          <FadeContent blur className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-medium mb-4">
              <HardHat size={14} />{tx("rEALProjects")}</div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-white mb-4">{tx("deployedAcrossChina")}</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">{tx("fromMunicipalRoadDust")}</p>
          </FadeContent>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <SpotlightCard key={project.location} spotlightColor="rgba(245, 158, 11, 0.1)" className="glass-card rounded-2xl border-spray-500/10 group hover:border-spray-500/30 transition-colors">
                <div className="relative h-48">
                  <Image
                    src={project.image}
                    alt={`${project.location} ${project.type}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-950/80 to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="text-white font-semibold mb-1">{project.location}</h3>
                  <p className="text-gray-500 text-sm">{project.type}</p>
                </div>
              </SpotlightCard>
            ))}
          </div>

          {/* Project Photo Gallery */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="relative rounded-2xl overflow-hidden border border-spray-500/10">
              <Image
                src="/images/industrial/fog-pole-road.webp"
                alt={tc("realProjectPhotosFrom")}
                width={600}
                height={400}
                className="w-full h-auto object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-deep-950/90 to-transparent">
                <p className="text-white text-sm font-medium">{tx("henanXiAnGuang")}</p>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden border border-spray-500/10">
              <Image
                src="/images/products/mg-industrial-factory-mist.webp"
                alt={tc("customerFeedbackRealLife")}
                width={600}
                height={400}
                className="w-full h-auto object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-deep-950/90 to-transparent">
                <p className="text-white text-sm font-medium">{tx("xingtaiChengduOldCity")}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section className="max-w-4xl mx-auto px-6 py-16">
          <FAQSection title={tc("industrialDustSuppressionFaqs")} faqs={faqs} accentColor="amber" />
        </section>

        {/* ===== CTA ===== */}
        <section className="max-w-7xl mx-auto px-6">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-spray-900/80 to-deep-900" />
            <div className="absolute inset-0 bg-mesh opacity-50" />
            <div className="relative p-10 md:p-16 text-center">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-white mb-4">{tx("readyToSuppressDust")}</h2>
              <p className="text-gray-400 max-w-xl mx-auto mb-8">{tx("getACustomizedQuote")}</p>
              <Magnet magnetStrength={4}>
                <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-spray-500 text-black font-semibold hover:bg-spray-400 transition-colors">
                  {tx("requestAQuote")}
                  <ArrowRight size={18} weight="bold" />
                </Link>
              </Magnet>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
