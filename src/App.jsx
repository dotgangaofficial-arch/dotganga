import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./App.css";
import { trackPixelStandard, trackPixelCustom } from "./utils/metaPixel";
import avatar from "./assets/images/avatar.webp";
import logo from "./assets/images/dotgangalogo.webp";
import clapper from "./assets/images/img-film-clapper.webp";
import { FlipWord } from "./FlipClock";
import mobileMock from "./assets/images/mobile-mock.webp";
import bg1 from "./assets/images/bg-1.webp";
import bg2 from "./assets/images/bg-2.webp";
import bg3 from "./assets/images/bg-3.webp";
import bg4 from "./assets/images/bg-4.webp";
import dotSocial from "./assets/images/dotsocial.webp";
import digitalPren from "./assets/images/digitalpren.webp";

// Import Help Card Images
import websiteImg from "./assets/images/card-website.webp";
import websiteActiveImg from "./assets/images/card-website-active.webp";
import personalImg from "./assets/images/card-personal.webp";
import personalActiveImg from "./assets/images/card-personal-active.webp";
import brandingImg from "./assets/images/card-branding.webp";
import brandingActiveImg from "./assets/images/card-branding-active.webp";
import performanceImg from "./assets/images/card-performance.webp";
import performanceActiveImg from "./assets/images/card-performance-active.webp";
import socialImg from "./assets/images/card-social.webp";
import socialActiveImg from "./assets/images/card-social-active.webp";
import seoImg from "./assets/images/card-seo.webp";
import seoActiveImg from "./assets/images/card-seo-active.webp";

// Import Video Assets & Posters for Filmstrip & Mockup
import video1 from "./assets/video/video1.webm";
import video2 from "./assets/video/video2.webm";
import video3 from "./assets/video/video3.webm";
import video4 from "./assets/video/video4.webm";
import video5 from "./assets/video/video5.webm";
import video6 from "./assets/video/video6.webm";
import video7 from "./assets/video/video7.webm";
import video8 from "./assets/video/video8.webm";
import video9 from "./assets/video/video9.webm";
import video10 from "./assets/video/video10.webm";

import poster1 from "./assets/video/poster1.webp";
import poster2 from "./assets/video/poster2.webp";
import poster3 from "./assets/video/poster3.webp";
import poster4 from "./assets/video/poster4.webp";
import poster5 from "./assets/video/poster5.webp";
import poster6 from "./assets/video/poster6.webp";
import poster7 from "./assets/video/poster7.webp";
import poster8 from "./assets/video/poster8.webp";
import poster9 from "./assets/video/poster9.webp";
import poster10 from "./assets/video/poster10.webp";

const reelsData = [
  { id: 1, video: video1, poster: poster1 },
  { id: 2, video: video2, poster: poster2 },
  { id: 3, video: video3, poster: poster3 },
  { id: 4, video: video4, poster: poster4 },
  { id: 5, video: video5, poster: poster5 },
  { id: 6, video: video6, poster: poster6 },
  { id: 7, video: video7, poster: poster7 },
  { id: 8, video: video8, poster: poster8 },
  { id: 9, video: video9, poster: poster9 },
  { id: 10, video: video10, poster: poster10 },
];

// Import Client Logos
import logo6 from "./assets/Dotganga Portfolio/6.svg";
import logo12 from "./assets/Dotganga Portfolio/12.svg";
import logo19 from "./assets/Dotganga Portfolio/19.svg";
import logo35 from "./assets/Dotganga Portfolio/35.svg";
import logoDMStudio from "./assets/Dotganga Portfolio/DM Studio.svg";
import logoMask from "./assets/Dotganga Portfolio/Mask group.svg";
import logoKake from "./assets/Dotganga Portfolio/Kake Di Hatti.svg";
import logoMayank from "./assets/Dotganga Portfolio/Mayank Fashion.svg";
import logoSMRE from "./assets/Dotganga Portfolio/SMRE.svg";
import logoProRoute from "./assets/Dotganga Portfolio/ProRoute Landscape Logo Background erased 1.svg";
import logoWithName from "./assets/Dotganga Portfolio/logo-with-nametransprent-1-1 1.svg";

// Import New Client Logos (WebP format)
import logoGb from "./assets/images/client-logos/logo-gb.webp";
import logoCoffea from "./assets/images/client-logos/logo-coffea.webp";
import logoSatyam from "./assets/images/client-logos/logo-satyam-lingerie.webp";
import logoKrishnaVilas from "./assets/images/client-logos/logo-krishna-vilas.webp";
import logoRehab360 from "./assets/images/client-logos/logo-rehab-360.webp";
import logoCaPoint from "./assets/images/client-logos/logo-ca-point.webp";
import logoEuroKids from "./assets/images/client-logos/logo-euro-kids.webp";
import logoSankalp from "./assets/images/client-logos/logo-sankalp.webp";
import logoGulabHalwa from "./assets/images/client-logos/logo-gulab-halwa.webp";
import logoArvind from "./assets/images/client-logos/logo-arvind-handicrafts.webp";
import logoPoshtira from "./assets/images/client-logos/logo-poshtira.webp";
import logoRajaji from "./assets/images/client-logos/logo-rajaji.webp";
// Import 12 Social Formats Showcase Items from images
const socialGridImagesObj = import.meta.glob("./assets/images/grid-*.webp", {
  eager: true,
  import: "default",
});
const socialGridImages = Object.values(socialGridImagesObj);

// Animated counter component using requestAnimationFrame to ensure all counters finish at the same time
const AnimatedCounter = ({ target, start, duration = 2000 }) => {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!start) return;
    let startTimestamp = null;
    let animationFrameId = null;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);

      // Easing function (easeOutQuad) for smoother look
      const easeProgress = progress * (2 - progress);

      setCount(Math.floor(easeProgress * target));

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);

    return () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [target, start, duration]);

  // Format number with commas
  const formatNumber = (num) => {
    return num.toLocaleString();
  };

  return <span>{formatNumber(count)}</span>;
};

const wordPairs = [
  { word1: "Clicks", word2: "Customers" },
  { word1: "Traffic", word2: "Conversions" },
  { word1: "Brands", word2: "Communities" },
  { word1: "Campaigns", word2: "Growth" },
];

const helpOptions = [
  {
    name: "More Sales & Orders",
    img: performanceImg,
    activeImg: performanceActiveImg,
  },
  { name: "Video Ads & Reels", img: personalImg, activeImg: personalActiveImg },
  { name: "Website / Store", img: websiteImg, activeImg: websiteActiveImg },
  {
    name: "Branding & Packaging",
    img: brandingImg,
    activeImg: brandingActiveImg,
  },
  { name: "Social Media Growth", img: socialImg, activeImg: socialActiveImg },
  { name: "Search & Organic SEO", img: seoImg, activeImg: seoActiveImg },
];

const budgetStages = [
  { id: "50k-150k", label: "₹50K – ₹1.5L", sub: "Starter" },
  { id: "150k-300k", label: "₹1.5L – ₹3L", sub: "Growth" },
  { id: "300k-plus", label: "₹3L+", sub: "Full-Scale" },
];

const initialFormData = {
  businessName: "",
  contactPerson: "",
  phoneNumber: "",
  helpWith: [],
  email: "",
  website: "",
  instagram: "",
  brandStage: "",
  projectDetails: "",
  botcheck: false,
};

function App() {
  const navigate = useNavigate();
  const [index, setIndex] = React.useState(0);
  const [activeVideo, setActiveVideo] = React.useState(reelsData[0].video);
  const mockupVideoRef = React.useRef(null);
  const lastSwitchTimeRef = React.useRef(0);
  const reelSectionRef = React.useRef(null);

  const [currentStep, setCurrentStep] = React.useState(1);
  const scrollToForm = () => {
    const el = document.getElementById("book-call-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };
  const [formData, setFormData] = React.useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState("");

  const formTrackingRef = React.useRef({
    started: false,
    submitted: false,
    abandonedSent: false,
    lastStep: 1,
    lastField: null,
    filledFields: new Set(),
  });

  const ensureFormStarted = (fieldName, step) => {
    const tracker = formTrackingRef.current;
    tracker.abandonedSent = false;
    if (!tracker.started) {
      tracker.started = true;
      trackPixelCustom("FormStart", {
        step,
        first_field: fieldName,
      });
    }
  };

  const handleFieldFocus = (fieldName, step) => {
    ensureFormStarted(fieldName, step);
    formTrackingRef.current.lastStep = step;
    formTrackingRef.current.lastField = fieldName;
    trackPixelCustom("FormFieldFocus", {
      step,
      field_name: fieldName,
    });
  };

  const handleFieldBlur = (fieldName, step, value) => {
    const hasValue = Boolean(typeof value === "string" ? value.trim() : value);
    if (hasValue) {
      formTrackingRef.current.filledFields.add(fieldName);
    } else {
      formTrackingRef.current.filledFields.delete(fieldName);
    }
    trackPixelCustom("FormFieldBlur", {
      step,
      field_name: fieldName,
      has_value: hasValue,
    });
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (submitError) setSubmitError("");
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleHelpToggle = (option) => {
    if (submitError) setSubmitError("");
    ensureFormStarted("helpWith", 1);
    formTrackingRef.current.lastStep = 1;
    formTrackingRef.current.lastField = "helpWith";

    const current = formData.helpWith || [];
    const isSelecting = !current.includes(option);
    const updated = isSelecting
      ? [...current, option]
      : current.filter((item) => item !== option);

    if (updated.length > 0) {
      formTrackingRef.current.filledFields.add("helpWith");
    } else {
      formTrackingRef.current.filledFields.delete("helpWith");
    }

    trackPixelCustom("FormOptionSelect", {
      step: 1,
      field_name: "helpWith",
      option,
      selected: isSelecting,
    });

    setFormData((prev) => ({
      ...prev,
      helpWith: updated,
    }));
  };

  const handleStageSelect = (stage) => {
    if (submitError) setSubmitError("");
    ensureFormStarted("brandStage", 2);
    formTrackingRef.current.lastStep = 2;
    formTrackingRef.current.lastField = "brandStage";

    const isSelecting = formData.brandStage !== stage;
    const matchedStage = budgetStages.find((s) => s.label === stage);
    const stageLabel = matchedStage
      ? `${matchedStage.label} (${matchedStage.sub})`
      : stage;

    if (isSelecting) {
      formTrackingRef.current.filledFields.add("brandStage");
    } else {
      formTrackingRef.current.filledFields.delete("brandStage");
    }

    trackPixelCustom("FormOptionSelect", {
      step: 2,
      field_name: "brandStage",
      option: stageLabel,
      selected: isSelecting,
    });

    setFormData((prev) => ({
      ...prev,
      brandStage: isSelecting ? stage : "",
    }));
  };

  const isStepOneComplete =
    Boolean(formData.businessName.trim()) &&
    Boolean(formData.contactPerson.trim()) &&
    formData.phoneNumber.replace(/\D/g, "").length >= 10 &&
    formData.helpWith.length > 0;

  const trimmedEmail = formData.email.trim();
  const isStepTwoComplete =
    (!trimmedEmail || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) &&
    Boolean(formData.instagram.trim()) &&
    Boolean(formData.brandStage) &&
    Boolean(formData.projectDetails.trim());

  const handleNextStep = () => {
    if (!isStepOneComplete) return;
    formTrackingRef.current.lastStep = 2;
    formTrackingRef.current.abandonedSent = false;
    const servicesNeeded =
      formData.helpWith && formData.helpWith.length > 0
        ? formData.helpWith.join(", ")
        : "Not specified";
    trackPixelCustom("FormStep1Completed", {
      services_needed: servicesNeeded,
      service_count: (formData.helpWith || []).length,
    });
    setCurrentStep(2);
  };

  const handlePrevStep = () => {
    formTrackingRef.current.lastStep = 1;
    trackPixelCustom("FormStepBack", {
      from_step: 2,
      to_step: 1,
    });
    setCurrentStep(1);
  };

  React.useEffect(() => {
    const fireAbandoned = () => {
      const tracker = formTrackingRef.current;
      if (!tracker.started || tracker.submitted || tracker.abandonedSent)
        return;
      tracker.abandonedSent = true;
      trackPixelCustom("FormAbandoned", {
        last_step: tracker.lastStep,
        last_field: tracker.lastField || "none",
        filled_fields: Array.from(tracker.filledFields).join(", ") || "none",
        filled_count: tracker.filledFields.size,
      });
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        fireAbandoned();
      }
    };

    window.addEventListener("pagehide", fireAbandoned);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      window.removeEventListener("pagehide", fireAbandoned);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting || !isStepOneComplete || !isStepTwoComplete) return;
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const businessName = formData.businessName.trim();
      const contactPerson = formData.contactPerson.trim();
      const phoneNumber = formData.phoneNumber.trim();
      const email = formData.email.trim();
      const rawWebsite = formData.website.trim();
      const rawInstagram = formData.instagram.trim();
      const projectDetails = formData.projectDetails.trim();

      const formattedWebsite = rawWebsite
        ? /^https?:\/\//i.test(rawWebsite)
          ? rawWebsite
          : /^www\./i.test(rawWebsite)
            ? `https://${rawWebsite}`
            : `https://www.${rawWebsite}`
        : "";

      const formattedInstagram = rawInstagram
        ? /^https?:\/\//i.test(rawInstagram)
          ? rawInstagram
          : /instagram\.com\//i.test(rawInstagram)
            ? `https://${rawInstagram}`
            : rawInstagram.startsWith("@")
              ? rawInstagram
              : `@${rawInstagram}`
        : "";

      const matchedStage = budgetStages.find(
        (s) => s.label === formData.brandStage,
      );
      const formattedBudgetStage = matchedStage
        ? `${matchedStage.label} (${matchedStage.sub})`
        : formData.brandStage || "Not specified";

      const servicesNeeded =
        formData.helpWith && formData.helpWith.length > 0
          ? formData.helpWith.join(", ")
          : "Not specified";

      const payload = {
        access_key: "48456eb3-8e98-4189-8c0e-dace94934ae7",
        subject: `New Brand Inquiry: ${businessName || "Brand"} - ${contactPerson || "Lead"}`,
        from_name: "DotGanga Website Form",
        name: contactPerson,
        ...(email ? { email, replyto: email } : {}),
        botcheck: formData.botcheck,
        brand_business_name: businessName,
        phone_whatsapp: phoneNumber,
        services_needed: servicesNeeded,
        website: formattedWebsite || "Not provided",
        instagram: formattedInstagram,
        estimated_marketing_budget: formattedBudgetStage,
        project_brief_goals: projectDetails || "Not provided",
      };

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        formTrackingRef.current.submitted = true;
        trackPixelStandard("Lead", {
          content_name: "DotGanga Brand Inquiry",
          services_needed: servicesNeeded,
          budget_stage: formattedBudgetStage,
        });
        setCurrentStep(1);
        setFormData(initialFormData);
        navigate("/thank-you", {
          state: {
            businessName,
            contactPerson,
            servicesNeeded,
            budgetStage: formattedBudgetStage,
          },
        });
      } else {
        console.error("Web3Forms response:", data);
        const reason = data.message || `http_${response.status}`;
        trackPixelCustom("FormSubmitError", {
          step: 2,
          reason,
        });
        setSubmitError(
          data.message ||
            "Unable to submit your request right now. Please try again.",
        );
      }
    } catch (err) {
      console.error("Form submission error:", err);
      trackPixelCustom("FormSubmitError", {
        step: 2,
        reason: "network_error",
      });
      setSubmitError(
        "Network error while submitting. Please check your connection and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };
  const [startCounters, setStartCounters] = React.useState(false);
  const metricsRef = React.useRef(null);

  React.useEffect(() => {
    if (!metricsRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStartCounters(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(metricsRef.current);
    return () => observer.disconnect();
  }, []);

  const collageSectionRef = React.useRef(null);
  const col1Ref = React.useRef(null);
  const col2Ref = React.useRef(null);
  const col3Ref = React.useRef(null);
  const col4Ref = React.useRef(null);

  React.useEffect(() => {
    let scrollTimeout = null;

    const handleScroll = () => {
      if (!collageSectionRef.current) return;
      const rect = collageSectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top < windowHeight && rect.bottom > 0) {
        const progress =
          (windowHeight - rect.top) / (windowHeight + rect.height);
        const clampedProgress = Math.max(0, Math.min(1, progress));

        const isMobile = window.innerWidth <= 768;
        const maxShift = isMobile ? 60 : 120; // Shift in pixels (smaller on mobile)
        const shiftOdd = (clampedProgress - 0.5) * maxShift;
        const shiftEven = -(clampedProgress - 0.5) * maxShift;

        if (isMobile) {
          // 2-column mobile curve (Columns 1 & 3 are left, Columns 2 & 4 are right)
          if (col1Ref.current)
            col1Ref.current.style.transform = `translateY(${shiftOdd}px) rotateY(10deg) translateZ(-30px)`;
          if (col2Ref.current)
            col2Ref.current.style.transform = `translateY(${shiftEven}px) rotateY(-10deg) translateZ(-30px)`;
          if (col3Ref.current)
            col3Ref.current.style.transform = `translateY(${shiftOdd}px) rotateY(10deg) translateZ(-30px)`;
          if (col4Ref.current)
            col4Ref.current.style.transform = `translateY(${shiftEven}px) rotateY(-10deg) translateZ(-30px)`;
        } else {
          // 4-column desktop curve
          if (col1Ref.current)
            col1Ref.current.style.transform = `translateY(${shiftOdd}px) rotateY(15deg) translateZ(-60px)`;
          if (col2Ref.current)
            col2Ref.current.style.transform = `translateY(${shiftEven}px) rotateY(5deg) translateZ(-10px)`;
          if (col3Ref.current)
            col3Ref.current.style.transform = `translateY(${shiftOdd}px) rotateY(-5deg) translateZ(-10px)`;
          if (col4Ref.current)
            col4Ref.current.style.transform = `translateY(${shiftEven}px) rotateY(-15deg) translateZ(-60px)`;
        }

        if (scrollTimeout) {
          clearTimeout(scrollTimeout);
        }

        scrollTimeout = setTimeout(() => {
          if (col1Ref.current) col1Ref.current.style.transform = "none";
          if (col2Ref.current) col2Ref.current.style.transform = "none";
          if (col3Ref.current) col3Ref.current.style.transform = "none";
          if (col4Ref.current) col4Ref.current.style.transform = "none";
        }, 200);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeout) clearTimeout(scrollTimeout);
    };
  }, []);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % wordPairs.length);
    }, 4500); // Cycle every 4.5 seconds for a more relaxed reading pace
    return () => clearInterval(timer);
  }, []);

  // Play active reel video smoothly without interruption
  React.useEffect(() => {
    if (mockupVideoRef.current) {
      mockupVideoRef.current.load();
      mockupVideoRef.current.play().catch(() => {});
    }
  }, [activeVideo]);

  // Center video detector: updates phone mockup smoothly with a minimum 4s dwell time per reel
  React.useEffect(() => {
    const updateActiveVideo = () => {
      const now = Date.now();
      // Allow current video to play for at least 4s so visitors can watch without constant restarts
      if (now - lastSwitchTimeRef.current < 4000) return;

      const mockupEl = document.querySelector(".reel-phone-mockup");
      const videoEls = document.querySelectorAll(
        ".filmstrip-track .film-frame",
      );
      if (!mockupEl || videoEls.length === 0) return;

      const mockupRect = mockupEl.getBoundingClientRect();
      const centerPoint = mockupRect.left + mockupRect.width / 2;

      let minDistance = Infinity;
      let closestIdx = 0;

      videoEls.forEach((el, index) => {
        const rect = el.getBoundingClientRect();
        const frameCenter = rect.left + rect.width / 2;
        const distance = Math.abs(frameCenter - centerPoint);
        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = index;
        }
      });

      const videoIndex = closestIdx % reelsData.length;
      const targetVideo = reelsData[videoIndex].video;
      if (targetVideo && targetVideo !== activeVideo) {
        lastSwitchTimeRef.current = now;
        setActiveVideo(targetVideo);
      }
    };

    const interval = setInterval(updateActiveVideo, 500);
    return () => clearInterval(interval);
  }, [activeVideo]);

  const handleHeroMouseMove = (e) => {
    const hero = e.currentTarget;
    const rect = hero.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    hero.style.setProperty("--mouse-x", x);
    hero.style.setProperty("--mouse-y", y);
  };

  const handleHeroMouseLeave = (e) => {
    const hero = e.currentTarget;
    hero.style.setProperty("--mouse-x", "0");
    hero.style.setProperty("--mouse-y", "0");
  };

  const partnerLogos = [
    {
      name: "CA Point",
      icon: (
        <img
          src={logoCaPoint}
          className="client-logo-svg"
          alt="CA Point"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "Sankalp Food Court",
      icon: (
        <img
          src={logoSankalp}
          className="client-logo-svg"
          alt="Sankalp The Food Court"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "Coffea",
      icon: (
        <img
          src={logoCoffea}
          className="client-logo-svg"
          alt="Coffea"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "Logo 6",
      icon: (
        <img
          src={logo6}
          className="client-logo-svg invert-to-white"
          alt="Logo 6"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "Satyam Lingerie",
      icon: (
        <img
          src={logoSatyam}
          className="client-logo-svg"
          alt="Satyam Lingerie"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "Kake Di Hatti",
      icon: (
        <img
          src={logoKake}
          className="client-logo-svg"
          alt="Kake Di Hatti"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "Krishna Vilas",
      icon: (
        <img
          src={logoKrishnaVilas}
          className="client-logo-svg"
          alt="Krishna Vilas Namkeen"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "Logo 12",
      icon: (
        <img
          src={logo12}
          className="client-logo-svg invert-to-white"
          alt="Logo 12"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "Rehab 360",
      icon: (
        <img
          src={logoRehab360}
          className="client-logo-svg"
          alt="Rehab 360"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "Mayank Fashion",
      icon: (
        <img
          src={logoMayank}
          className="client-logo-svg"
          alt="Mayank Fashion"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "Euro Kids",
      icon: (
        <img
          src={logoEuroKids}
          className="client-logo-svg"
          alt="Euro Kids"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "Logo 19",
      icon: (
        <img
          src={logo19}
          className="client-logo-svg invert-to-white"
          alt="Logo 19"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "Gulab Halwa",
      icon: (
        <img
          src={logoGulabHalwa}
          className="client-logo-svg"
          alt="Gulab Halwa"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "SMRE",
      icon: (
        <img
          src={logoSMRE}
          className="client-logo-svg"
          alt="SMRE"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "Arvind Handicrafts",
      icon: (
        <img
          src={logoArvind}
          className="client-logo-svg"
          alt="Arvind Handicrafts"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "Poshtira",
      icon: (
        <img
          src={logoPoshtira}
          className="client-logo-svg"
          alt="Poshtira"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "ProRoute",
      icon: (
        <img
          src={logoProRoute}
          className="client-logo-svg"
          alt="ProRoute"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "Rajaji",
      icon: (
        <img
          src={logoRajaji}
          className="client-logo-svg"
          alt="Rajaji"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "Logo 35",
      icon: (
        <img
          src={logo35}
          className="client-logo-svg invert-to-white"
          alt="Logo 35"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "GB",
      icon: (
        <img
          src={logoGb}
          className="client-logo-svg"
          alt="GB"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "Logo With Name",
      icon: (
        <img
          src={logoWithName}
          className="client-logo-svg"
          alt="Logo"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "DM Studio",
      icon: (
        <img
          src={logoDMStudio}
          className="client-logo-svg invert-to-white"
          alt="DM Studio"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      name: "Mask Group",
      icon: (
        <img
          src={logoMask}
          className="client-logo-svg"
          alt="Mask Group"
          loading="lazy"
          decoding="async"
        />
      ),
    },
  ];

  // Double the list for infinite marquee animation
  const marqueeItems = [...partnerLogos, ...partnerLogos];

  return (
    <div
      className="app-container"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
    >
      {/* Navigation Header */}
      <header className="navbar">
        <div className="logo-container">
          <Link to="/" style={{ display: "inline-flex", alignItems: "center" }}>
            <img src={logo} alt="DotGanga Logo" className="logo-img" />
          </Link>
        </div>
        <Link
          to="/contact"
          className="btn-contact"
          style={{
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          Contact us
        </Link>
      </header>

      {/* Hero Section */}
      <main className="hero-section">
        {/* Background Decorative Corner/Edge Elements */}
        <div className="hero-bg-wrapper">
          <img src={bg3} alt="" className="bg-element bg-element-left-top" />
          <img src={bg4} alt="" className="bg-element bg-element-right-top" />
          <img
            src={bg2}
            alt=""
            className="bg-element bg-element-right-middle"
          />
          <img src={bg1} alt="" className="bg-element bg-element-left-bottom" />
        </div>

        <div className="hero-content-wrapper">
          {/* Floating Badges */}
          <div className="floating-badge-wrapper badge-strategy-pos">
            <span className="floating-badge badge-strategy">Strategy</span>
          </div>
          <div className="floating-badge-wrapper badge-success-pos">
            <span className="floating-badge badge-success">Proven Success</span>
          </div>

          {/* Small subtitle indicator */}
          <span className="hero-subtitle">#1 Your Marketing Agency</span>

          {/* Hero Headline */}
          <div className="hero-title-container">
            <h1 className="hero-title">
              <span className="hero-title-row">Every Day,</span>
              <span className="hero-title-row clicks-into-container">
                We Turn
                <span className="clapper-wrapper">
                  <img
                    src={clapper}
                    alt="Film clapper illustration"
                    className="clapper-sticker"
                  />
                </span>
                <FlipWord
                  word={wordPairs[index].word1}
                  className="clicks-into"
                />
              </span>
              <span className="hero-title-row into-line-container">
                <span className="into-wrapper">
                  <img
                    src={avatar}
                    alt="Retro avatar illustration"
                    className="sticker-avatar"
                  />
                  Into
                </span>
              </span>
              <span className="hero-title-row customers-container">
                <div className="floating-badge-wrapper badge-creative-pos left-dynamic-badge">
                  <span className="floating-badge badge-creative">
                    Creative
                  </span>
                </div>
                <FlipWord word={wordPairs[index].word2} className="customers" />
                <div className="floating-badge-wrapper badge-marketing-pos last-dynamic-badge">
                  <span className="floating-badge badge-marketing">
                    Marketing
                  </span>
                </div>
              </span>
            </h1>
          </div>

          {/* Description paragraph */}
          <p className="hero-desc">
            From strategy to execution — we handle everything from SEO to paid
            ads, social media, web design, and beyond.
          </p>

          {/* Book Call Button */}
          <button className="btn-cta" onClick={scrollToForm}>
            Book A Call
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      </main>

      {/* Collaborating logo section */}
      <section className="collaborating-section">
        <h2 className="collaborating-title">100+ Brand 100+ Story</h2>

        <div className="logo-marquee-container">
          <div className="logo-marquee-track">
            {marqueeItems.map((partner, index) => (
              <div key={index} className="logo-item">
                {partner.icon}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="services-header">
          <div className="services-title-col">
            <span className="services-subtitle">Our Service</span>
            <h2 className="services-heading">
              Everything Your
              <br />
              Brand Needs Online
            </h2>
          </div>
          <p className="services-desc">
            From SEO and paid ads to social media, branding, and web design — we
            offer everything you need to grow and succeed online.
          </p>
        </div>

        <div className="services-grid">
          <div className="service-card card-seo">
            <h3 className="service-card-title">SEO Marketing</h3>
            <p className="service-card-desc">
              We boost your search rankings and draw organic traffic through
              smart keyword research and quality content.
            </p>
          </div>

          <div className="service-card card-paid">
            <h3 className="service-card-title">Paid Advertising</h3>
            <p className="service-card-desc">
              Maximize ROI with targeted ads on Google, Meta, and more. We
              manage your budget for quick, measurable results.
            </p>
          </div>

          <div className="service-card card-social">
            <h3 className="service-card-title">Social Management</h3>
            <p className="service-card-desc">
              We cultivate your online community with engaging content and
              strategic management across all social platforms.
            </p>
          </div>

          <div className="service-card card-branding">
            <h3 className="service-card-title">Branding Strategy</h3>
            <p className="service-card-desc">
              We craft your unique brand identity, from logo to messaging,
              creating a story that resonates with your audience.
            </p>
          </div>

          <div className="service-card card-web">
            <h3 className="service-card-title">Web Development</h3>
            <p className="service-card-desc">
              Our team creates fast, responsive websites that look great and are
              optimized for conversions and growth.
            </p>
          </div>

          <div className="service-card card-email">
            <h3 className="service-card-title">Email & CRM Campaigns</h3>
            <p className="service-card-desc">
              Nurture leads and build lasting customer relationships with
              targeted email and CRM campaigns designed to convert.
            </p>
          </div>
        </div>
      </section>

      {/* About Agency Section */}
      <section className="about-section">
        <div className="about-paper-wrapper">
          {/* Curved Zigzag Moving Divider */}
          <div className="about-zigzag-divider"></div>

          <div className="about-container">
            {/* Left Column */}
            <div className="about-left">
              <div className="about-brand">
                <img
                  src={logo}
                  alt="DotGanga Logo"
                  className="about-brand-logo"
                />
                <span className="about-brand-tm">™</span>
              </div>

              <div className="about-metrics-list" ref={metricsRef}>
                <div className="about-metric-item">
                  <div className="metric-number">
                    <AnimatedCounter target={100} start={startCounters} />+
                  </div>
                  <div className="metric-label">Happy Clients</div>
                </div>
                <div className="about-metric-item">
                  <div className="metric-number">
                    <AnimatedCounter target={100} start={startCounters} />+
                  </div>
                  <div className="metric-label">Websites Delivered</div>
                </div>
                <div className="about-metric-item">
                  <div className="metric-number">
                    <AnimatedCounter target={2000} start={startCounters} />+
                  </div>
                  <div className="metric-label">Shoots Done</div>
                </div>
                <div className="about-metric-item">
                  <div className="metric-number">
                    <AnimatedCounter target={10000} start={startCounters} />+
                  </div>
                  <div className="metric-label">Videos Edited</div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="about-right">
              <div className="about-headline-container">
                {/* Floating Badges */}
                <div className="about-badge-wrapper about-badge-strategy-pos">
                  <span className="about-badge about-badge-strategy">
                    Strategy
                  </span>
                </div>
                <div className="about-badge-wrapper about-badge-success-pos">
                  <span className="about-badge about-badge-success">
                    Proven Success
                  </span>
                </div>
                <div className="about-badge-wrapper about-badge-marketing-pos">
                  <span className="about-badge about-badge-marketing">
                    Marketing
                  </span>
                </div>

                <h2 className="about-headline">
                  WE HELP BRANDS GROW, CONNECT,
                  <span className="about-avatar-wrapper">
                    <img
                      src={avatar}
                      alt="Retro avatar illustration"
                      className="about-avatar-img"
                    />
                  </span>
                  AND{" "}
                  <span className="highlight-orange">
                    LEAD THROUGH STRATEGY
                  </span>
                  , CREATIVITY, AND DIGITAL.
                </h2>
              </div>

              <div className="about-content-single">
                <p className="about-desc-single">
                  A Rajasthan-based creative agency pushing brands beyond
                  boundaries through design, storytelling, and strategy. We are
                  a multidisciplinary design studio rooted in the cultural heart
                  of Rajasthan, creating expressive, strategy-driven work that
                  helps brands stand out, connect deeply, and grow with purpose.
                  Our passion is to craft visionary solutions for ambitious
                  brands, pushing the limits of creativity and design.
                </p>
              </div>

              <button className="btn-about-more">
                More About Us
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Reel Section */}
      <section className="reel-section" ref={reelSectionRef}>
        <div className="reel-container">
          <span className="reel-subtitle">Featured Work</span>
          <h2 className="reel-title">Check Our Latest Reels</h2>
          <div className="reel-mockup-container">
            <div className="reel-mockup-wrapper-outer">
              {/* Filmstrip Camera Roll Background */}
              <div className="filmstrip-container">
                <div className="filmstrip-track">
                  {[...reelsData, ...reelsData].map((reel, idx) => (
                    <div
                      key={idx}
                      className={`film-frame ${activeVideo === reel.video ? "active-film-frame" : ""}`}
                      onClick={() => {
                        lastSwitchTimeRef.current = Date.now();
                        setActiveVideo(reel.video);
                      }}
                      title="Click to preview this reel"
                      style={{ cursor: "pointer" }}
                    >
                      <div className="film-sprocket-holes top"></div>
                      <div className="film-image-container">
                        <img
                          src={reel.poster}
                          alt={`Reel Preview ${reel.id}`}
                          className="film-frame-img"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <div className="film-sprocket-holes bottom"></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mobile Mockup in Front */}
              <div className="reel-phone-mockup">
                <div className="phone-screen">
                  <img
                    src={mobileMock}
                    alt="Mobile Reel Mockup"
                    className="reel-mockup-img"
                    decoding="async"
                  />
                  <video
                    ref={mockupVideoRef}
                    src={activeVideo}
                    className="mockup-video"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collage Section */}
      <section className="collage-section" ref={collageSectionRef}>
        <div className="collage-container">
          <span className="collage-subtitle">Showcase Grid</span>
          <h2 className="collage-title">Expressive Social Formats</h2>
          <div className="collage-grid">
            <div className="collage-column" ref={col1Ref}>
              {socialGridImages.slice(0, 3).map((img, idx) => (
                <div key={idx} className="collage-item ratio-3-4">
                  <img
                    src={img}
                    alt={`Social Format ${idx + 1}`}
                    className="collage-img"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
            <div className="collage-column" ref={col2Ref}>
              {socialGridImages.slice(3, 6).map((img, idx) => (
                <div key={idx} className="collage-item ratio-3-4">
                  <img
                    src={img}
                    alt={`Social Format ${idx + 4}`}
                    className="collage-img"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
            <div className="collage-column" ref={col3Ref}>
              {socialGridImages.slice(6, 9).map((img, idx) => (
                <div key={idx} className="collage-item ratio-3-4">
                  <img
                    src={img}
                    alt={`Social Format ${idx + 7}`}
                    className="collage-img"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
            <div className="collage-column" ref={col4Ref}>
              {socialGridImages.slice(9, 12).map((img, idx) => (
                <div key={idx} className="collage-item ratio-3-4">
                  <img
                    src={img}
                    alt={`Social Format ${idx + 10}`}
                    className="collage-img"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full-width Footer Conversational Form Section */}
      <div id="form" style={{ position: "relative", top: "-40px" }}></div>
      <div id="book-call" style={{ position: "relative", top: "-40px" }}></div>
      <div id="book" style={{ position: "relative", top: "-40px" }}></div>
      <div id="contact" style={{ position: "relative", top: "-40px" }}></div>
      <section className="footer-form-section" id="book-call-form">
        <div className="footer-form-container">
          <div className="footer-form-logo-wrapper">
            <img src={logo} alt="DotGanga Logo" className="footer-form-logo" />
          </div>
          <form className="conversational-form" onSubmit={handleFormSubmit}>
            <input
              type="checkbox"
              name="botcheck"
              checked={formData.botcheck}
              onChange={handleInputChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ display: "none" }}
            />
            {/* Step Indicator */}
            <div className="form-step-indicator">
              <div
                className={`step-dot ${currentStep === 1 ? "active" : ""}`}
              />
              <div
                className={`step-dot ${currentStep === 2 ? "active" : ""}`}
              />
            </div>

            {currentStep === 1 ? (
              <div className="form-step step-one-fade">
                <h2 className="form-step-title">Let’s Work Together</h2>
                <p className="form-step-subtitle">
                  Tell us about your brand & what you want to build
                </p>

                <div className="input-group">
                  <label htmlFor="businessName">BRAND / BUSINESS NAME *</label>
                  <input
                    type="text"
                    id="businessName"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleInputChange}
                    onFocus={() => handleFieldFocus("businessName", 1)}
                    onBlur={(e) =>
                      handleFieldBlur("businessName", 1, e.target.value)
                    }
                    placeholder="e.g. Acme, Velvet Skincare"
                    required
                  />
                </div>

                <div className="input-row">
                  <div className="input-group">
                    <label htmlFor="contactPerson">YOUR NAME *</label>
                    <input
                      type="text"
                      id="contactPerson"
                      name="contactPerson"
                      value={formData.contactPerson}
                      onChange={handleInputChange}
                      onFocus={() => handleFieldFocus("contactPerson", 1)}
                      onBlur={(e) =>
                        handleFieldBlur("contactPerson", 1, e.target.value)
                      }
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="input-group">
                    <label htmlFor="phoneNumber">PHONE / WHATSAPP *</label>
                    <input
                      type="tel"
                      id="phoneNumber"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      onFocus={() => handleFieldFocus("phoneNumber", 1)}
                      onBlur={(e) =>
                        handleFieldBlur("phoneNumber", 1, e.target.value)
                      }
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>
                </div>

                <div className="input-group">
                  <label id="helpWithLabel">WHAT DO YOU NEED HELP WITH? *</label>
                  <div
                    className="help-cards-grid"
                    role="group"
                    aria-labelledby="helpWithLabel"
                  >
                    {helpOptions.map((option) => {
                      const isSelected = (formData.helpWith || []).includes(
                        option.name,
                      );
                      return (
                        <button
                          key={option.name}
                          type="button"
                          className={`help-card ${isSelected ? "active" : ""}`}
                          onClick={() => handleHelpToggle(option.name)}
                          aria-pressed={isSelected}
                        >
                          <span className="help-card-name">{option.name}</span>
                          <img
                            src={isSelected ? option.activeImg : option.img}
                            alt={option.name}
                            className="help-card-img"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="form-actions-bottom">
                  <span className="auto-next-hint">
                    {isStepOneComplete
                      ? "✓ Ready to proceed"
                      : "Complete the required fields above to continue"}
                  </span>
                  <button
                    type="button"
                    className="btn-form-next"
                    disabled={!isStepOneComplete}
                    onClick={handleNextStep}
                  >
                    Next Step →
                  </button>
                </div>
              </div>
            ) : (
              <div className="form-step step-two-fade">
                <h2 className="form-step-title">Project Details</h2>
                <p className="form-step-subtitle">
                  A few quick details to help us prepare for our discussion
                </p>

                <div className="input-group">
                  <label htmlFor="email">
                    EMAIL ADDRESS{" "}
                    <span className="label-optional">(Optional)</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    onFocus={() => handleFieldFocus("email", 2)}
                    onBlur={(e) => handleFieldBlur("email", 2, e.target.value)}
                    placeholder="you@yourbrand.com"
                  />
                </div>

                <div className="input-row">
                  <div className="input-group">
                    <label htmlFor="website">
                      WEBSITE <span className="label-optional">(Optional)</span>
                    </label>
                    <div className="input-prefix-wrapper">
                      <span className="input-prefix">www.</span>
                      <input
                        type="text"
                        id="website"
                        name="website"
                        value={formData.website}
                        onChange={handleInputChange}
                        onFocus={() => handleFieldFocus("website", 2)}
                        onBlur={(e) =>
                          handleFieldBlur("website", 2, e.target.value)
                        }
                        placeholder="yourbrand.com"
                      />
                    </div>
                  </div>

                  <div className="input-group">
                    <label htmlFor="instagram">INSTAGRAM *</label>
                    <div className="input-prefix-wrapper">
                      <span className="input-prefix">@</span>
                      <input
                        type="text"
                        id="instagram"
                        name="instagram"
                        value={formData.instagram}
                        onChange={handleInputChange}
                        onFocus={() => handleFieldFocus("instagram", 2)}
                        onBlur={(e) =>
                          handleFieldBlur("instagram", 2, e.target.value)
                        }
                        placeholder="yourhandle"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="input-group">
                  <label id="brandStageLabel">ESTIMATED MARKETING BUDGET *</label>
                  <div
                    className="stage-chips-grid"
                    role="group"
                    aria-labelledby="brandStageLabel"
                  >
                    {budgetStages.map((stage) => {
                      const isSelected = formData.brandStage === stage.label;
                      return (
                        <button
                          key={stage.id}
                          type="button"
                          className={`stage-chip ${isSelected ? "active" : ""}`}
                          onClick={() => handleStageSelect(stage.label)}
                          aria-pressed={isSelected}
                        >
                          <span className="stage-chip-title">
                            {stage.label}
                          </span>
                          <span className="stage-chip-sub">{stage.sub}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="input-group">
                  <label htmlFor="projectDetails">PROJECT BRIEF / GOALS *</label>
                  <textarea
                    id="projectDetails"
                    name="projectDetails"
                    className="form-textarea"
                    value={formData.projectDetails}
                    onChange={handleInputChange}
                    onFocus={() => handleFieldFocus("projectDetails", 2)}
                    onBlur={(e) =>
                      handleFieldBlur("projectDetails", 2, e.target.value)
                    }
                    placeholder="Share any specific goals, timelines, or requirements..."
                    rows={3}
                    required
                  />
                </div>

                {submitError && (
                  <div className="form-submit-error" role="alert">
                    {submitError}
                  </div>
                )}

                <div className="form-actions-bottom">
                  <button
                    type="button"
                    className="btn-form-back"
                    onClick={handlePrevStep}
                  >
                    ← Go Back
                  </button>
                  <button
                    type="submit"
                    className="btn-form-submit"
                    disabled={isSubmitting || !isStepTwoComplete}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Request →"}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Brand Footer */}
      <footer className="brand-footer">
        <div className="footer-top">
          <div className="footer-brand-info">
            <img src={logo} alt="DotGanga Logo" className="footer-logo" />
            <p className="footer-tagline">
              Pushing brands beyond boundaries through design, storytelling, and
              strategy.
            </p>
          </div>

          <div className="footer-partners">
            <img
              src={dotSocial}
              alt="DotSocial"
              className="footer-partner-logo dotsocial-logo"
            />
            <a
              href="https://www.instagram.com/digitallpreneurs/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex" }}
            >
              <img
                src={digitalPren}
                alt="DigitalPren"
                className="footer-partner-logo digitalpren-logo"
              />
            </a>
            <div className="footer-social-links">
              <a
                href="https://www.instagram.com/dotganga/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link"
                aria-label="Instagram"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a
                href="https://in.linkedin.com/company/dotganga"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link"
                aria-label="LinkedIn"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-links-grid">
            <div className="footer-links-column">
              <span className="footer-column-title">Company</span>
              <Link to="/careers" className="footer-link">
                Careers
              </Link>
              <Link to="/privacy-policy" className="footer-link">
                Privacy Policy
              </Link>
              <Link to="/terms" className="footer-link">
                Terms & Conditions
              </Link>
              <div className="footer-contact-row">
                <Link to="/contact" className="footer-link">
                  Contact Us
                </Link>
                <div className="footer-social-links mobile-social-links">
                  <a
                    href="https://www.instagram.com/dotganga/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon-link"
                    aria-label="Instagram"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect
                        x="2"
                        y="2"
                        width="20"
                        height="20"
                        rx="5"
                        ry="5"
                      ></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </a>
                  <a
                    href="https://in.linkedin.com/company/dotganga"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon-link"
                    aria-label="LinkedIn"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect x="2" y="9" width="4" height="12"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright-text">
            © {new Date().getFullYear()} DotGanga. All rights reserved. •
            Premier Digital Marketing, Video Production & Social Media
            Management Agency in Jodhpur, Rajasthan.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
