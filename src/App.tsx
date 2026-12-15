import {
  ArrowRight,
  BookOpen,
  Bot,
  Clock,
  Eye,
  Gamepad2,
  HeartHandshake,
  Home,
  Lock,
  MessageCircleWarning,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { FaqAccordion } from './components/FaqAccordion';
import { InteractiveResources } from './components/InteractiveResources';
import { ResilientImage } from './components/ResilientImage';
import { ThirtyDayProgramme } from './components/ThirtyDayProgramme';
import {
  CHECKOUT_URL,
  DIGITAL_CONCERNS,
  IMAGES,
  LearnItem,
  WHAT_YOU_WILL_LEARN,
  WHO_IS_THIS_FOR,
} from './data/handbookData';

function renderLearnIcon(iconName: LearnItem['iconName']) {
  const iconProps = { className: 'w-5 h-5 text-[#0878D1]', 'aria-hidden': true as const };
  switch (iconName) {
    case 'eye':
      return <Eye {...iconProps} />;
    case 'shield-alert':
      return <ShieldAlert {...iconProps} />;
    case 'message-circle-warning':
      return <MessageCircleWarning {...iconProps} />;
    case 'lock':
      return <Lock {...iconProps} />;
    case 'gamepad-2':
      return <Gamepad2 {...iconProps} />;
    case 'bot':
      return <Bot {...iconProps} />;
    case 'clock':
      return <Clock {...iconProps} />;
    case 'sliders':
      return <Sliders {...iconProps} />;
  }
}

function renderAudienceIcon(index: number) {
  const iconProps = { className: 'w-6 h-6 text-[#00A99D]', 'aria-hidden': true as const };
  if (index === 0) return <Home {...iconProps} />;
  if (index === 1) return <Users {...iconProps} />;
  return <HeartHandshake {...iconProps} />;
}

export default function App() {
  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-white text-[#071B38]">
      {/* Skip to main content for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#071B38] focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold"
      >
        Skip to content
      </a>

      {/* Top Bar: Strict 3-Zone Contract (Brand — 4 single-line links — 1 CTA). Sticky on desktop only to stay under 15% mobile sticky cap */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-[#071B38]/10 md:sticky md:top-0 md:z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-8">
          <a
            href="#top"
            className="font-editorial text-sm sm:text-lg font-bold tracking-tight text-[#071B38] truncate min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0878D1] rounded"
          >
            The Internet Safety Handbook
          </a>

          <nav
            aria-label="Page sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#071B38]/75"
          >
            <a
              href="#guides"
              className="hover:text-[#0878D1] transition-colors whitespace-nowrap shrink-0"
            >
              The Guides
            </a>
            <a
              href="#curriculum"
              className="hover:text-[#0878D1] transition-colors whitespace-nowrap shrink-0"
            >
              What You Learn
            </a>
            <a
              href="#resources"
              className="hover:text-[#0878D1] transition-colors whitespace-nowrap shrink-0"
            >
              Resources
            </a>
            <a
              href="#faq"
              className="hover:text-[#0878D1] transition-colors whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
          </nav>

          <div className="shrink-0">
            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0878D1] hover:bg-[#0664B0] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0878D1] focus-visible:ring-offset-2"
            >
              Get the Bundle
            </a>
          </div>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {/* SECTION 1: HERO SECTION */}
        <section
          id="top"
          className="bg-gradient-to-b from-[#F4F7FA] via-[#F4F7FA]/70 to-white pt-10 pb-16 sm:pt-16 sm:pb-24 border-b border-[#071B38]/8"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Hero Copy */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 space-y-6"
              >
                <p className="text-xs sm:text-sm font-medium text-[#0878D1]">
                  Digital Parenting Bundle · Ages 7–17 · By Abdulhamid .I. Sadiq
                </p>

                <h1 className="text-[clamp(2.15rem,4vw,3.35rem)] font-bold leading-[1.12] tracking-tight text-[#071B38]">
                  Your Child&apos;s Digital World Is Bigger Than You Think. Are They Protected?
                </h1>

                <p className="text-base sm:text-lg leading-relaxed text-[#071B38]/80 max-w-xl">
                  The internet offers incredible opportunities for children, but it also exposes them
                  to risks many parents don&apos;t fully understand. Get the practical knowledge and
                  tools to help your children navigate the digital world more safely and
                  confidently.
                </p>

                <div className="pt-2 space-y-3">
                  <a
                    href={CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto max-w-full inline-flex items-center justify-center gap-2 px-4 sm:px-7 py-3.5 sm:py-4 text-[11px] sm:text-base font-bold tracking-wide text-white bg-[#0878D1] hover:bg-[#0664B0] rounded-xl shadow-sm transition-colors duration-150 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0878D1] focus-visible:ring-offset-2"
                  >
                    <span>GET THE COMPLETE PARENT BUNDLE</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <p className="text-xs sm:text-sm text-[#071B38]/70 font-medium">
                    Instant Digital Access <span aria-hidden="true">|</span> Practical Parenting
                    Resources
                  </p>
                </div>
              </motion.div>

              {/* Hero Visual: Main Product Cover with Family */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6"
              >
                <div className="max-w-lg mx-auto lg:ml-auto rounded-2xl overflow-hidden border border-[#071B38]/12 bg-[#071B38] shadow-xl">
                  <div className="aspect-square w-full overflow-hidden">
                    <ResilientImage
                      src={IMAGES.mainCover}
                      alt="The Internet Safety Handbook for Parents by Abdulhamid I. Sadiq showing a family using a tablet together"
                      className="w-full h-full object-cover"
                      fallbackTitle="The Internet Safety Handbook for Parents"
                      eager
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 2: THE PROBLEM */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
              {/* Left Sticky-feeling Editorial Context */}
              <div className="lg:col-span-5 space-y-6">
                <p className="text-xs font-semibold tracking-wider text-[#00A99D]">
                  Understanding Today&apos;s Landscape
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold leading-[1.16] tracking-tight text-[#071B38]">
                  Being a Good Parent Today Also Means Understanding Their Online World.
                </h2>
                <p className="text-base leading-relaxed text-[#071B38]/80">
                  Even from the safety of your living room, children regularly interact with
                  strangers, social platforms, online games, AI tools, and digital communities. Most
                  parents care deeply—they simply were never given a clear map of how these spaces
                  work today.
                </p>
                <p className="text-base leading-relaxed text-[#071B38]/80">
                  You don&apos;t need to panic or disconnect your family from technology. You only
                  need clear awareness of where risks appear and practical ways to guide your child
                  through them.
                </p>

                <div className="pt-2 rounded-2xl overflow-hidden border border-[#071B38]/10 bg-[#071B38] shadow-sm">
                  <div className="aspect-square w-full overflow-hidden">
                    <ResilientImage
                      src={IMAGES.topicsCovered}
                      alt="Topics Covered Include: Cyberbullying and Online Harassment, Online Grooming and Sextortion, Privacy, Scams and Digital Fraud, Social Media Safety, Gaming Safety, AI, Deepfakes and Emerging Risks, and Healthy Screen Habits"
                      className="w-full h-full object-cover"
                      fallbackTitle="Topics Covered in the Handbook"
                    />
                  </div>
                  <div className="px-5 py-3.5 bg-white border-t border-[#071B38]/10 text-xs text-[#071B38]/70">
                    Informed guidance begins with understanding every area of your child&apos;s
                    online life.
                  </div>
                </div>
              </div>

              {/* Right: 7 Highlighted Concerns */}
              <div className="lg:col-span-7">
                <div className="divide-y divide-[#071B38]/10 border-t border-b border-[#071B38]/10">
                  {DIGITAL_CONCERNS.map((concern) => (
                    <div key={concern.id} className="py-5 sm:py-6 flex items-start gap-5">
                      <span className="font-mono text-sm font-medium text-[#0878D1] tabular-nums pt-0.5 shrink-0">
                        {concern.number}
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold text-[#071B38] leading-snug">
                          {concern.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#071B38]/75 mt-1.5 leading-relaxed">
                          {concern.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: INTRODUCING THE SOLUTION */}
        <section id="guides" className="py-16 sm:py-24 bg-[#F4F7FA] border-y border-[#071B38]/8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <p className="text-xs font-semibold tracking-wider text-[#0878D1]">
                The Two-Guide Digital Bundle · By Abdulhamid .I. Sadiq
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold leading-[1.15] tracking-tight text-[#071B38]">
                Introducing The Internet Safety Handbook for Parents.
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#071B38]/80">
                A complete two-guide digital bundle designed to help parents understand online
                risks, recognize warning signs early, and establish practical family internet safety
                habits that actually stick.
              </p>
            </div>

            {/* Both Ebook Covers Displayed Together */}
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden border border-[#071B38]/12 bg-white shadow-md max-w-lg mx-auto">
                  <div className="aspect-square w-full overflow-hidden">
                    <ResilientImage
                      src={IMAGES.twoGuideBundle}
                      alt="Both ebook covers displayed together: The Internet Safety Research & Blueprint and The Internet Safety Handbook for Parents"
                      className="w-full h-full object-cover"
                      fallbackTitle="Complete Two-Guide Digital Bundle"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                {/* Guide 1 */}
                <article className="bg-white rounded-2xl border border-[#071B38]/10 p-6 sm:p-7 space-y-2.5">
                  <p className="text-xs font-semibold text-[#00A99D]">Guide 01 · Core Manual</p>
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#071B38] leading-snug">
                    Complete Internet Safety Handbook
                  </h3>
                  <p className="text-sm sm:text-base text-[#071B38]/75 leading-relaxed">
                    Plain-language parenting guidance covering grooming warning signs,
                    cyberbullying response, social media and gaming settings, AI misinformation, and
                    everyday family screen routines.
                  </p>
                  <p className="text-xs text-[#071B38]/60 pt-1">
                    Digital PDF · Readable on phone, tablet, or computer
                  </p>
                </article>

                {/* Guide 2 */}
                <article className="bg-white rounded-2xl border border-[#071B38]/10 p-6 sm:p-7 space-y-2.5">
                  <p className="text-xs font-semibold text-[#0878D1]">
                    Guide 02 · Companion Blueprint
                  </p>
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#071B38] leading-snug">
                    Research &amp; Digital Safety Blueprint
                  </h3>
                  <p className="text-sm sm:text-base text-[#071B38]/75 leading-relaxed">
                    Evidence-informed research insights paired with structured digital safety
                    frameworks, printable checklists, and the 30-day family implementation roadmap.
                  </p>
                  <p className="text-xs text-[#071B38]/60 pt-1">
                    Digital PDF · Includes printable worksheets &amp; trackers
                  </p>
                </article>
              </div>
            </div>

            <div className="mt-10 text-center space-y-3">
              <a
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm sm:text-base font-bold tracking-wide text-white bg-[#0878D1] hover:bg-[#0664B0] rounded-xl shadow-sm transition-colors duration-150 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0878D1] focus-visible:ring-offset-2"
              >
                <span>GET BOTH GUIDES NOW</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <p className="text-xs text-[#071B38]/65">
                Two-guide bundle · Instant digital download via Selar
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4: WHAT YOU WILL LEARN */}
        <section id="curriculum" className="py-16 sm:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#00A99D]">
                Inside the Handbook
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold leading-[1.15] tracking-tight text-[#071B38]">
                What You Will Learn
              </h2>
              <p className="text-base sm:text-lg text-[#071B38]/75 leading-relaxed">
                Eight core areas of modern digital parenting explained clearly, without confusing
                technical jargon.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {WHAT_YOU_WILL_LEARN.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#071B38]/12 p-6 flex flex-col justify-between transition-colors duration-150 hover:border-[#0878D1]/45"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-11 h-11 rounded-xl bg-[#F4F7FA] flex items-center justify-center">
                        {renderLearnIcon(item.iconName)}
                      </div>
                      <span className="font-mono text-xs font-medium text-[#071B38]/45 tabular-nums">
                        {item.number}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#071B38] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#071B38]/75 mt-2 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: PRACTICAL RESOURCES INCLUDED */}
        <section id="resources" className="py-16 sm:py-24 bg-[#F4F7FA] border-y border-[#071B38]/8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12 space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#0878D1]">
                Printable Checklists &amp; Agreements
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold leading-[1.15] tracking-tight text-[#071B38]">
                More Than Just Information. Tools You Can Actually Use.
              </h2>
              <p className="text-base sm:text-lg text-[#071B38]/75 leading-relaxed">
                Select any worksheet below to preview the practical checklists, trackers, and
                family guides included in your digital bundle.
              </p>
            </div>

            <InteractiveResources />
          </div>
        </section>

        {/* SECTION 6: THE 30-DAY FAMILY SAFETY PROGRAMME */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12 space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#00A99D]">
                Structured Daily Habit Building
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold leading-[1.15] tracking-tight text-[#071B38]">
                The 30-Day Family Safety Programme
              </h2>
              <p className="text-base sm:text-lg text-[#071B38]/80 leading-relaxed">
                Reading a book is only the beginning. You receive a structured 30-day programme with
                short, manageable daily activities to help your family build safer internet habits
                together across five core areas.
              </p>
            </div>

            <ThirtyDayProgramme />
          </div>
        </section>

        {/* SECTION 7: WHO IS THIS FOR? */}
        <section className="py-16 sm:py-24 bg-[#F4F7FA] border-y border-[#071B38]/8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold tracking-wider text-[#0878D1]">
                  Age Focus: Children Aged 7–17
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold leading-[1.15] tracking-tight text-[#071B38]">
                  Who Is This For?
                </h2>
              </div>
              <p className="text-sm sm:text-base font-semibold text-[#071B38] md:text-right">
                The handbook covers children aged 7–17.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-[#071B38]/12 bg-white shadow-sm max-w-md mx-auto">
                  <div className="aspect-square w-full overflow-hidden">
                    <ResilientImage
                      src={IMAGES.whoItIsFor}
                      alt="Perfect For: Parents and Guardians, Teachers and Educators, and Child Safety and Community Professionals"
                      className="w-full h-full object-cover"
                      fallbackTitle="Who This Handbook Is For"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-5">
                {WHO_IS_THIS_FOR.map((audience, idx) => (
                  <article
                    key={audience.id}
                    className="bg-white rounded-2xl border border-[#071B38]/12 p-6 flex flex-col sm:flex-col lg:flex-row lg:items-center gap-5"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#071B38] flex items-center justify-center shrink-0">
                      {renderAudienceIcon(idx)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold text-[#071B38] leading-snug">
                        {audience.title}
                      </h3>
                      <p className="text-sm text-[#071B38]/75 mt-1.5 leading-relaxed">
                        {audience.description}
                      </p>
                      <p className="mt-2.5 text-xs font-medium text-[#0878D1]">
                        {audience.focus}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 8: FINAL PURCHASE SECTION */}
        <section className="py-16 sm:py-24 bg-[#071B38] text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Product Mockup Showcase */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-5 items-center max-w-lg mx-auto w-full">
                <div className="rounded-xl overflow-hidden border border-white/15 shadow-2xl bg-[#071B38]">
                  <div className="aspect-square">
                    <ResilientImage
                      src={IMAGES.mainCover}
                      alt="The Internet Safety Handbook for Parents cover"
                      className="w-full h-full object-cover"
                      fallbackTitle="The Internet Safety Handbook for Parents"
                    />
                  </div>
                </div>
                <div className="rounded-xl overflow-hidden border border-white/15 shadow-2xl bg-white">
                  <div className="aspect-square">
                    <ResilientImage
                      src={IMAGES.twoGuideBundle}
                      alt="Two-Guide Bundle covers"
                      className="w-full h-full object-cover"
                      fallbackTitle="Two-Guide Bundle"
                    />
                  </div>
                </div>
              </div>

              {/* Final Purchase Copy & CTA */}
              <div className="lg:col-span-7 space-y-6">
                <p className="text-xs sm:text-sm font-medium text-[#00A99D]">
                  Complete Two-Guide Digital Bundle · 8 Printable Tools · 30-Day Programme
                </p>

                <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.14] tracking-tight text-white">
                  Your Child Deserves to Explore the Digital World With Confidence.
                </h2>

                <p className="text-base sm:text-lg leading-relaxed text-white/85 max-w-2xl">
                  You cannot control everything your child encounters online, but you can equip them
                  with the knowledge, awareness and habits to make safer decisions.
                </p>

                <div className="pt-2 space-y-3">
                  <a
                    href={CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm sm:text-base font-bold tracking-wide text-[#071B38] bg-[#FFD43B] hover:bg-[#F5C623] rounded-xl shadow-md transition-colors duration-150 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD43B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071B38]"
                  >
                    <span>GET INSTANT ACCESS</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <p className="text-xs sm:text-sm text-white/75 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#00A99D] shrink-0" aria-hidden="true" />
                    <span>
                      Secure checkout through Selar. Digital product. Instant access after purchase.
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 9: FAQ */}
        <section id="faq" className="py-16 sm:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10 space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#0878D1]">
                Common Questions
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold leading-[1.15] tracking-tight text-[#071B38]">
                Frequently Asked Questions
              </h2>
            </div>

            <FaqAccordion />

            <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#F4F7FA] border border-[#071B38]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-1">
                <h3 className="text-lg font-semibold text-[#071B38]">
                  Ready to start building safer digital habits?
                </h3>
                <p className="text-sm text-[#071B38]/75">
                  Download both guides, all 8 practical checklists, and the 30-day programme today.
                </p>
              </div>
              <a
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto max-w-full inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3.5 text-[11px] sm:text-sm font-bold text-white bg-[#0878D1] hover:bg-[#0664B0] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0878D1]"
              >
                <span>GET THE COMPLETE PARENT BUNDLE</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer (extra bottom padding on mobile so sticky bar does not cover footer links) */}
      <footer className="bg-[#F4F7FA] border-t border-[#071B38]/10 pt-10 pb-24 md:pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#071B38] font-editorial font-bold">
              <BookOpen className="w-4 h-4 text-[#0878D1]" aria-hidden="true" />
              <span>The Internet Safety Handbook for Parents</span>
            </div>
            <p className="text-xs text-[#071B38]/65">
              By Abdulhamid .I. Sadiq <span aria-hidden="true">·</span> Digital Educational Bundle
              for Families (Ages 7–17)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#071B38]/75">
            <a href="#guides" className="hover:text-[#0878D1] transition-colors">
              The Guides
            </a>
            <a href="#resources" className="hover:text-[#0878D1] transition-colors">
              Resources
            </a>
            <a href="#faq" className="hover:text-[#0878D1] transition-colors">
              FAQ
            </a>
            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0878D1] font-semibold hover:underline"
            >
              Purchase on Selar
            </a>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Purchase Bar: compact (< 15% viewport height) and strictly mobile-only */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#071B38]/95 backdrop-blur-sm border-t border-white/15 px-4 py-2.5">
        <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-white truncate">
              Complete Parent Bundle
            </p>
            <p className="text-[11px] text-white/75 truncate">
              2 Digital Guides · Instant Access
            </p>
          </div>
          <a
            href={CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold text-[#071B38] bg-[#FFD43B] hover:bg-[#F5C623] rounded-lg whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD43B]"
          >
            <span>GET BUNDLE</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
