"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TeamCardFive from '@/components/sections/team/TeamCardFive';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="medium"
        sizing="mediumLarge"
        background="aurora"
        cardStyle="inset"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Team",
          id: "team",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Bright Dental"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardTestimonial
      background={{
        variant: "gradient-bars",
      }}
      title="Your Brightest Smile Starts Here"
      description="Expert dental care delivered with compassion and modern technology in a comfortable environment."
      testimonials={[
        {
          name: "John Doe",
          handle: "@johndoe",
          testimonial: "Excellent service and very gentle care. The best dental experience I've had.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-getting-treatment-hairdresser-shop_23-2149230932.jpg",
        },
        {
          name: "Sarah Smith",
          handle: "@sarahsm",
          testimonial: "My teeth have never felt better. The clinic is so professional and clean.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/female-patient-smiling-while-looking-mirror_107420-65403.jpg",
        },
        {
          name: "Michael Brown",
          handle: "@mbrown",
          testimonial: "Highly recommended for their expert advice and friendly approach.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/head-shot-positive-curly-haired-woman-keeps-hands-chin-closes-eyes-smiles-broadly-enjoys-nice-time-good-company-dressed-fashionable-clothes-isolated-pink-wall_273609-42297.jpg",
        },
        {
          name: "Emily White",
          handle: "@emwhite",
          testimonial: "Professional treatment and amazing results. Truly satisfied.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-patient-dentist_1303-9360.jpg",
        },
        {
          name: "David Clark",
          handle: "@dclark",
          testimonial: "Fantastic experience from check-in to treatment. Very gentle staff.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-successful-businesspeople-showing-thumb-up-sign-office_23-2147923403.jpg",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/young-female-dentist-treating-patients-teeth-with-dental-microscope-dentistry-concept_169016-67130.jpg?_wi=1"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-pleased-smiling-woman-dentist-s-clinic_329181-20765.jpg",
          alt: "Portrait of pleased and smiling woman",
        },
        {
          src: "http://img.b2bpic.net/free-photo/glad-pretty-young-african-american-female-model-with-broad-gentle-smile-has-frizzy-curly-bushy-hair-dark-skin-poses-camera-with-cheerful-expression_273609-3112.jpg",
          alt: "Happy African American model",
        },
        {
          src: "http://img.b2bpic.net/free-photo/older-woman-with-thumb-up_1149-1162.jpg",
          alt: "Older woman with thumb up",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-african-american-healthcare-expert-looking-camera_637285-11471.jpg",
          alt: "Happy healthcare professional",
        },
        {
          src: "http://img.b2bpic.net/free-photo/attractive-brunette-woman-smiling-looking-camera_197531-33823.jpg",
          alt: "Attractive brunette smiling",
        },
      ]}
      avatarText="Join 5000+ happy patients"
      marqueeItems={[
        {
          type: "text",
          text: "Teeth Whitening",
        },
        {
          type: "text",
          text: "Root Canals",
        },
        {
          type: "text",
          text: "Dental Implants",
        },
        {
          type: "text",
          text: "Pediatric Care",
        },
        {
          type: "text",
          text: "General Dentistry",
        },
      ]}
      buttons={[
        {
          text: "Book Appointment",
          href: "#contact",
        },
        {
          text: "Learn More",
          href: "#about",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="A Legacy of Healthy Smiles"
      description="We are dedicated to providing superior dental healthcare, combining advanced dentistry with a personalized approach to your dental health needs."
      metrics={[
        {
          value: "15+",
          title: "Years Experience",
        },
        {
          value: "5000+",
          title: "Happy Patients",
        },
        {
          value: "100%",
          title: "Satisfaction Rate",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/dentist-smiling-while-examining-patient_107420-65292.jpg?_wi=1"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNineteen
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          tag: "Essential",
          title: "Regular Checkups",
          subtitle: "Prevention is key",
          description: "Routine exams to keep your teeth strong.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-medical-scalpel-with-other-instruments-medicine_23-2149299235.jpg?_wi=1",
        },
        {
          tag: "Aesthetic",
          title: "Teeth Whitening",
          subtitle: "Brighten your smile",
          description: "Safe, professional whitening services.",
          imageSrc: "http://img.b2bpic.net/free-photo/dental-tools-equipment-white-background_1232-4422.jpg?_wi=1",
        },
        {
          tag: "Specialized",
          title: "Orthodontics",
          subtitle: "Straighten your teeth",
          description: "Custom aligners for a confident smile.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-female-dentist-dental-office-dentist-work-dental-treatment-concept_169016-66732.jpg?_wi=1",
        },
      ]}
      title="Our Clinical Services"
      description="Comprehensive dental solutions tailored to your unique smile and oral health needs."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      team={[
        {
          id: "t1",
          name: "Dr. Alice",
          role: "Chief Dentist",
          imageSrc: "http://img.b2bpic.net/free-photo/people-meeting-medical-office-talk-about-pregnancy-childbirth-pregnant-woman-asking-advice-from-obstetrician-medic-having-conversation-with-expectant-patient-taking-notes_482257-45739.jpg",
        },
        {
          id: "t2",
          name: "Dr. John",
          role: "Orthodontist",
          imageSrc: "http://img.b2bpic.net/free-photo/dentist-adjusting-light_107420-74172.jpg",
        },
        {
          id: "t3",
          name: "Sarah",
          role: "Dental Hygienist",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-female-business-executive-standing-with-arms-crossed_1170-780.jpg",
        },
      ]}
      title="Meet Our Experts"
      description="Our team of skilled professionals is dedicated to your long-term oral health."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "John Doe",
          date: "Jan 2024",
          title: "Great Clinic",
          quote: "I am so impressed with the care I received here.",
          tag: "Happy",
          avatarSrc: "http://img.b2bpic.net/free-photo/side-view-smiley-doctor-checking-patient_23-2149726926.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/young-female-dentist-treating-patients-teeth-with-dental-microscope-dentistry-concept_169016-67130.jpg?_wi=2",
          imageAlt: "patient smiling in dental chair",
        },
        {
          id: "2",
          name: "Sarah Smith",
          date: "Feb 2024",
          title: "Professional",
          quote: "Highly recommend this clinic to my friends.",
          tag: "Professional",
          avatarSrc: "http://img.b2bpic.net/free-photo/doctor-writing-reports-while-discussing-with-patient_107420-74006.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/dentist-smiling-while-examining-patient_107420-65292.jpg?_wi=2",
          imageAlt: "patient smiling in dental chair",
        },
        {
          id: "3",
          name: "Michael Brown",
          date: "Mar 2024",
          title: "Excellent",
          quote: "The staff are so friendly and efficient.",
          tag: "Friendly",
          avatarSrc: "http://img.b2bpic.net/free-photo/attractive-patient-redviolet-dress-laying-dental-chair-while-female-dentist-treating-her-teeth-with-special-instruments_627829-9765.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-medical-scalpel-with-other-instruments-medicine_23-2149299235.jpg?_wi=2",
          imageAlt: "patient smiling in dental chair",
        },
        {
          id: "4",
          name: "Emily White",
          date: "Apr 2024",
          title: "Amazing",
          quote: "Best dental visit I've ever had.",
          tag: "Amazing",
          avatarSrc: "http://img.b2bpic.net/free-photo/female-patient-smiling-while-talking-doctor_107420-65663.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/dental-tools-equipment-white-background_1232-4422.jpg?_wi=2",
          imageAlt: "patient smiling in dental chair",
        },
        {
          id: "5",
          name: "David Clark",
          date: "May 2024",
          title: "Reliable",
          quote: "Very comfortable and professional team.",
          tag: "Reliable",
          avatarSrc: "http://img.b2bpic.net/free-photo/adoptive-mother-spending-time-with-her-daughter_23-2149501239.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/young-female-dentist-dental-office-dentist-work-dental-treatment-concept_169016-66732.jpg?_wi=2",
          imageAlt: "patient smiling in dental chair",
        },
      ]}
      title="Patient Reviews"
      description="Hear what our patients have to say about their experience with us."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "How often should I visit?",
          content: "We recommend checkups every 6 months.",
        },
        {
          id: "f2",
          title: "Is the process painful?",
          content: "Our team uses gentle, modern techniques to ensure your comfort.",
        },
        {
          id: "f3",
          title: "Do you accept insurance?",
          content: "Yes, we work with most major dental insurance plans.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Common questions about our services and dental health."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="Appointment"
      title="Ready to book?"
      description="Schedule your appointment and start your journey towards a healthier smile today."
      mediaAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/dentist-s-office-interior-with-modern-chair-special-dentisd-equipment-interior-stomatology-clinic_482257-11998.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Bright Dental"
      copyrightText="© 2025 Bright Dental Clinic. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
