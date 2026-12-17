'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Plus, Minus } from 'lucide-react';
import SectionHeritageBackdrop from './SectionHeritageBackdrop';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(1);

  const faqs: FAQItem[] = [
    {
      question: 'How are the wild Ceylon lagoon mud crabs brought to Toronto?',
      answer:
        'Our crabs are wild-caught by artisanal fishermen in the pristine mangrove estuaries of Negombo and Batticaloa in Sri Lanka. They are flown directly to Toronto Pearson International Airport via temperature-controlled air freight and transferred immediately into our custom 18°C salinity-balanced tanks in Yorkville.'
    },
    {
      question: 'How do I choose the right crab weight and spice level for my party?',
      answer:
        'For two guests, we recommend our Grand Reserve (900g) or Royal Jumbo (1.2kg), paired with Woodfired Kade Bread and Ghee Basmati Rice. Our Classic Medium heat highlights fragrant Ceylon spices, while Fiery Island Heat delivers intense island spice.'
    },
    {
      question: 'How does your 45-minute heated thermal delivery work?',
      answer:
        'Immediately after high-heat wok searing, your crab and gravies are sealed in insulated thermal capsules pre-heated to 68°C. Our private couriers deliver piping hot across Downtown Toronto, Yorkville, Forest Hill, Rosedale, and the GTA.'
    },
    {
      question: 'Can I book a private dining room or bespoke feast?',
      answer:
        'Yes. Our 124 Yorkville Avenue dining room offers curated private table settings for celebratory dinners and corporate hosting, complete with dedicated live crab presentations and sommelier pairings.'
    },
    {
      question: 'Is your seafood 100% Halal certified and sustainably sourced?',
      answer:
        'All of our live crabs, wild ocean prawns, and seafood are 100% Halal certified. We never use pork or lard in any preparation, and our wild lagoon catch strictly follows sustainable Sri Lankan fisheries guidelines.'
    },
    {
      question: 'Can I track my delivery or table order in real-time?',
      answer:
        'Yes. Upon confirming your order, you receive a dedicated Order Reference ID (e.g. #CC-8429) to track your catch from live tank selection and wok searing right to your doorstep.'
    },
    {
      question: 'Do I need to reserve our live mud crab before dining in?',
      answer:
        'Walk-ins are always welcome, however wild mud crabs over 1.2kg (Royal Jumbo and Colossal) are limited each evening based on daily air shipments. Pre-reserving your crab weight online guarantees your catch.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="py-20 sm:py-28 lg:py-32 relative bg-[#f4efe6] text-[#0f2942] border-t border-stone-200/70 overflow-hidden"
    >
      <SectionHeritageBackdrop section="faq" variant="light" opacityClass="opacity-[0.06]" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 xl:gap-20 items-center">
          {/* Left Column: Tall Rounded Editorial Dining Image */}
          <div className="lg:col-span-5 min-w-0">
            <div className="relative w-full aspect-[4/5] sm:aspect-[4/4.6] lg:h-[600px] lg:aspect-auto rounded-2xl overflow-hidden shadow-[0_18px_45px_rgba(15,41,66,0.10)] bg-stone-200">
              <Image
                src="/images/ocean-platter.jpg"
                alt="Candlelit dining experience and tiered wild Ceylon seafood platter at Crab Ceylon Yorkville"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Minimalist FAQ Typography & Divider Accordion */}
          <div className="lg:col-span-7 min-w-0 flex flex-col text-left">
            <span className="font-manrope text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500 mb-3 block">
              FAQS
            </span>

            <h2 className="font-manrope text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#0f2942] tracking-tight leading-[1.12] mb-7 sm:mb-9">
              Frequently Asked
              <br />
              Questions
            </h2>

            <div className="w-full">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;

                return (
                  <div
                    key={index}
                    className="border-b border-stone-300/80 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFAQ(index)}
                      className="w-full py-4 sm:py-[18px] text-left flex items-center justify-between gap-6 cursor-pointer focus:outline-none group"
                      aria-expanded={isOpen}
                    >
                      <span className="font-manrope text-[15px] sm:text-base font-semibold text-[#0f2942] group-hover:text-[#dc2626] transition-colors leading-snug">
                        {faq.question}
                      </span>

                      <span className="text-[#0f2942]/80 group-hover:text-[#dc2626] transition-colors flex-shrink-0">
                        {isOpen ? (
                          <Minus className="w-4 h-4 stroke-[1.75]" />
                        ) : (
                          <Plus className="w-4 h-4 stroke-[1.75]" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="pb-5 pr-8 text-[13.5px] sm:text-sm text-stone-600 font-manrope font-normal leading-relaxed animate-in fade-in duration-200">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
