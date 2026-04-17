"use client"

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import { Sparkles, Award, Beaker, TrendingUp, Heart, HelpCircle, BookOpen } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="bounce-effect"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="small"
      sizing="mediumLargeSizeLargeTitles"
      background="circleGradient"
      cardStyle="layered-gradient"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="glass"
      headingFontWeight="semibold"
    >
      <ReactLenis root>
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="FERLEX"
          navItems={[
            { name: "Skincare", id: "products" },
            { name: "Science", id: "ingredients" },
            { name: "Discover", id: "blog" },
            { name: "Support", id: "contact" }
          ]}
          button={{ text: "Get Glowing", href: "#products" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardRotatedCarousel
          title="Radiance Redefined by Science"
          description="Ferlex bridges the gap between botanical purity and clinical precision. Transform your skin with our bioactive formulas for a luminous, ageless future."
          tag="Luxury Botanical Skincare"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{ variant: "plain" }}
          buttons={[
            { text: "Explore Results", href: "#products" },
            { text: "Our Philosophy", href: "#ingredients" }
          ]}
          buttonAnimation="slide-up"
          carouselItems={[
            { id: "1", imageSrc: "http://img.b2bpic.net/free-photo/water-bottle_23-2147787436.jpg", imageAlt: "Ferlex signature serum application" },
            { id: "2", imageSrc: "http://img.b2bpic.net/free-photo/high-angle-containers-assortment_23-2148978191.jpg", imageAlt: "Minimalist Ferlex product packaging" },
            { id: "3", imageSrc: "http://img.b2bpic.net/free-photo/plants-transparent-vase-desk-against-white-backdrop_23-2147920681.jpg", imageAlt: "Botanical elements meet clinical glass" },
            { id: "4", imageSrc: "http://img.b2bpic.net/free-photo/woman-enjoying-sunlight_23-2151992835.jpg", imageAlt: "Ferlex face treatment ritual" },
            { id: "5", imageSrc: "http://img.b2bpic.net/free-photo/scientist-examining-substance-petri-dish-while-conducting-virus-research_181624-1110.jpg", imageAlt: "Dermatological precision in bottles" },
            { id: "6", imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-woman-with-hydrated-skin_23-2149432186.jpg", imageAlt: "Radiant skin close-up" }
          ]}
          autoPlay={true}
          autoPlayInterval={4000}
        />
        </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Dermatologist Trusted, Editor Approved"
          description=""
          names={["Vogue Wellness", "The Skin Journal", "Elle Beauty", "Clinical Daily", "Allure Science"]}
          textboxLayout="default"
          useInvertedBackground={false}
          showCard={false}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardFour
          title="Clinical Botanical Essentials"
          description="Potent, plant-derived actives encapsulated in advanced delivery systems to target deep hydration, cellular turnover, and skin barrier health."
          tag="Advanced Care"
          tagIcon={Award}
          tagAnimation="slide-up"
          products={[
            { id: "1", name: "Bio-Active Lift Serum", price: "$145", variant: "30ml • Firming & Plumping", imageSrc: "http://img.b2bpic.net/free-photo/serum-dropper-bottle-with-golden-liquid-peach-surface_23-2152010118.jpg" },
            { id: "2", name: "Hydra-Luxe Repair Cream", price: "$110", variant: "50ml • Intense Barrier Support", imageSrc: "http://img.b2bpic.net/free-photo/composition-skin-care-cream_23-2148761488.jpg" },
            { id: "3", name: "Phyto-Clarifying Essence", price: "$85", variant: "100ml • Brightening Toner", imageSrc: "http://img.b2bpic.net/free-photo/beautiful-eucalyptus-with-beauty-products_23-2149440661.jpg" },
            { id: "4", name: "Absolute Night Recovery Oil", price: "$160", variant: "30ml • Cellular Renewal", imageSrc: "http://img.b2bpic.net/free-photo/organic-cosmetic-product-with-dreamy-aesthetic-fresh-background_23-2151382878.jpg" }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="ingredients" data-section="ingredients">
        <FeatureCardSix
          title="The Ferlex Method"
          description="We combine rare botanical extracts with stable pharmaceutical-grade actives. Every formula is the result of years of rigorous lab testing."
          tag="Clinical Purity"
          tagIcon={Beaker}
          tagAnimation="slide-up"
          features={[
            { title: "Molecular Extraction", description: "High-pressure, low-heat extraction ensures the bio-availability of every plant essence we use.", imageSrc: "http://img.b2bpic.net/free-photo/laboratory-glassware-arrangement-high-angle_23-2149481707.jpg" },
            { title: "Clinical Integrity", description: "Third-party validation confirms that our products deliver measurable results on skin texture and elasticity.", imageSrc: "http://img.b2bpic.net/free-photo/scientist-examining-substance-petri-dish-while-conducting-virus-research_181624-1110.jpg" },
            { title: "Clean Performance", description: "No parabens, sulfates, or artificial fragrances. Only raw performance that respects your delicate skin biome.", imageSrc: "http://img.b2bpic.net/free-photo/minimalistic-science-banner-with-sample_23-2149431129.jpg" }
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="influencers" data-section="influencers">
        <FeatureCardOne
          title="The Ferlex Effect"
          description="See how experts and skincare enthusiasts are transforming their routines with Ferlex."
          tag="Community"
          tagIcon={Heart}
          tagAnimation="slide-up"
          features={[
            { title: "Dr. Sarah Chen", description: "Dermatologist choice for barrier repair.", imageSrc: "http://img.b2bpic.net/free-photo/smiling-girl-white-doctor-uniform_141793-259.jpg" },
            { title: "Maya Thorne", description: "Celebrity skincare routine staple.", imageSrc: "http://img.b2bpic.net/free-photo/pisces-portrait-beautiful-woman_23-2149275069.jpg" },
            { title: "Julian Voss", description: "Unisex daily maintenance guide.", imageSrc: "http://img.b2bpic.net/free-photo/man-giving-himself-scalp-massage_23-2151307465.jpg" },
            { title: "Sofia Alvarez", description: "Sensitive skin transformation result.", imageSrc: "http://img.b2bpic.net/free-photo/young-cute-woman-skin-care-portrait_624325-3573.jpg" },
            { title: "Liam O'Connor", description: "Hydration results in 7 days.", imageSrc: "http://img.b2bpic.net/free-photo/pretty-woman-sportswear-beach_273609-5398.jpg" },
            { title: "Chloe Bennett", description: "Morning glow routine essential.", imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-caucasian-girl-admires-her-appearance-while-looking-camera-through-mirror-brunette-green-shirt-is-ready-apply-makeup-skin-care-hydration-concept_197531-32270.jpg" }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="depth-3d"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardEleven
          title="Proven Results"
          description="The science speaks for itself. Experience skin that doesn't just feel better—it functions at its peak."
          tag="Clinical Impact"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          metrics={[
            { id: "1", value: "94%", title: "Improved Texture", description: "Visible softening of fine lines within 2 weeks of consistent application.", imageSrc: "http://img.b2bpic.net/free-photo/close-up-face-pores-texture_23-2149444133.jpg" },
            { id: "2", value: "89%", title: "Barrier Recovery", description: "Clinical reduction in transepidermal water loss after just 7 days.", imageSrc: "http://img.b2bpic.net/free-photo/side-view-young-man-skin-texture_23-2149457619.jpg" }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="blog" data-section="blog">
        <BlogCardOne
          title="The Ferlex Research Lab"
          description="Delving into the science of skin health, botanical discoveries, and sustainable beauty practices."
          tag="Insights"
          tagIcon={BookOpen}
          tagAnimation="slide-up"
          blogs={[
            { id: "1", category: "Science", title: "Understanding Retinol Alternatives", excerpt: "Why plant-based bakuchiol is the future of age-defying skin treatments.", imageSrc: "http://img.b2bpic.net/free-photo/blue-liquid-laboratory-glassware-with-pink-background_23-2149481686.jpg", authorName: "Dr. A. Miller", authorAvatar: "http://img.b2bpic.net/free-photo/medium-shot-woman-working-as-nurse_23-2151061590.jpg", date: "Oct 2025" },
            { id: "2", category: "Ingredients", title: "The Power of Bio-Fermentation", excerpt: "How we transform raw botanicals into highly potent, easily absorbed molecules.", imageSrc: "http://img.b2bpic.net/free-photo/horizontal-portrait-scientific-work-laboratory_273609-13426.jpg", authorName: "Jane Smith", authorAvatar: "http://img.b2bpic.net/free-photo/charming-girl-chair-hairdresser_23-2147769814.jpg", date: "Sep 2025" },
            { id: "3", category: "Routine", title: "Your Barrier First Regimen", excerpt: "A simple, science-backed approach to building resilient skin in any climate.", imageSrc: "http://img.b2bpic.net/free-photo/elevated-view-scrub-glove-sponge-brush-towel-moisturizing-cream-marble-background_23-2147926845.jpg", authorName: "Sarah Kim", authorAvatar: "http://img.b2bpic.net/free-photo/close-up-equity-analyst-working-proprietary-firm-reading-annual-company-reports-evaluate_482257-132953.jpg", date: "Aug 2025" }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Expert Skincare Guidance"
          description="We're here to help you understand your skin better. Find answers to common questions about our ingredients, routines, and shipping."
          tag="Knowledge Base"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/female-doctor-diagnosing-melanoma-body-female-patient_23-2149365771.jpg"
          imageAlt="Ferlex lab consultation"
          mediaPosition="left"
          mediaAnimation="slide-up"
          faqs={[
            { id: "1", title: "Are your products clinically tested?", content: "Yes. Every Ferlex formulation undergoes independent clinical testing for efficacy and safety." },
            { id: "2", title: "Can I use Ferlex on sensitive skin?", content: "Our formulas are pH-balanced and fragrance-free, developed with a focus on barrier health and minimal irritation." },
            { id: "3", title: "What is the Ferlex guarantee?", content: "If you don't notice a difference in your skin's hydration and texture within 30 days, we offer a full refund." }
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Talk to a Skincare Advisor"
          description="Have questions about your routine? Our certified cosmetic chemists are available to provide personalized product recommendations."
          inputs={[
            { name: "name", type: "text", placeholder: "Full Name", required: true },
            { name: "email", type: "email", placeholder: "Email Address", required: true }
          ]}
          textarea={{ name: "query", placeholder: "Describe your skin type or concerns...", required: true }}
          useInvertedBackground={false}
          buttonText="Get Guidance"
          mediaAnimation="slide-up"
          mediaPosition="right"
          imageSrc="http://img.b2bpic.net/free-photo/girl-receiving-facial-treatment-beauty-salon_23-2148194190.jpg"
          imageAlt="Scientific skin consultation"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="FERLEX"
          columns={[
            { items: [{ label: "Shop", href: "#products" }, { label: "Science", href: "#ingredients" }] },
            { items: [{ label: "Lab Journal", href: "#blog" }, { label: "About Us", href: "#" }] },
            { items: [{ label: "Support", href: "#contact" }, { label: "FAQ", href: "#faq" }] },
            { items: [{ label: "Privacy", href: "#" }, { label: "Terms", href: "#" }] }
          ]}
        />
      </div>
      </ReactLenis>
    </ThemeProvider>
  );
}