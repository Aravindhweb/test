import React, { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

const faqData = [
  {
    question: 'Is this going to be another theoretical, motivational talk?',
    answer:
      "Not really. This session is very hands-on and business-focused. Suresh Sir is known for practical frameworks not just ideas. So you’ll actually learn how to implement things like OKRs, business dashboards, and investor-readiness strategies in your own business.",
  },
  {
    question: 'Why is the workshop priced at ₹99 Is there a reason behind it?',
    answer:
      "Yes, the idea is to make it accessible to serious founders, regardless of where they are in their journey. Suresh Sir has done this session for ₹4,999 in the past, but this price is part of his effort to reach more small and mid-sized business owners across India. It's meant to get you in the room and make real change happen.",
  },
  {
    question: 'I already run a company. Will this workshop be too basic for me?',
    answer:
      "If you’re actively running a business, you’ll find the session very relevant, especially if you’re looking to scale faster, raise funds, or step out of daily operations. A lot of experienced founders attend this to rethink their structure, systems, and growth plan.",
  },
  {
    question: 'I’m just getting started. Will I be able to follow?',
    answer:
      "Yes, it’s structured to help both early-stage and established businesses. If you’re just starting out, this session will give you the right frameworks from Day 1, saving you from years of guesswork and inefficiencies.",
  },
  {
    question: 'What if I miss the session? Will a recording be available?',
    answer:
      "This particular workshop is conducted live and is meant to be experienced in real-time. There won’t be a recording shared afterward. We recommend blocking out the 3 hours so you can be fully present and get the most out of it.",
  },
  {
    question: 'What exactly will I learn inside the 3-hour session?',
    answer:
      `You’ll learn how to:
      - Make your business ready for investors and IPOs
      - Build execution systems that reduce dependency on you
      - Set clear 90-day OKRs that align your team
      - Use positioning to attract investor interest
      - Shift from being stuck in operations to thinking like a business leader
      Plus, there’s a live Q&A at the end to discuss real business problems.`,
  },
  {
    question: 'I’ve attended a lot of webinars before. How is this different?',
    answer:
      "This one is tightly packed and execution-led. It’s not about general business advice, it’s about actual methods used by companies that have grown fast, become profitable, or even gone public. You’ll be learning what’s been implemented by hundreds of real founders.",
  },
  {
    question: 'I’m not looking to go public right now. Will it still help me?',
    answer:
      "Definitely. This workshop isn’t just about IPO, it’s about building a business that is structured, scalable, and future-ready. Even if you're not looking to raise funds or list today, the systems and thinking you'll learn will help you grow with more clarity and control.",
  },
  {
    question: 'Can I ask my business-related questions during the session?',
    answer:
      "Yes. There’s a live Q&A segment where you can bring in your specific business challenge whether it's related to revenue, scaling, team building, or investor conversations and Suresh Sir will answer them directly.",
  },
  {
    question: 'How will I join the session after I book?',
    answer:
      "Once you register, you’ll get the Zoom link via email and WhatsApp. Just click the link at the scheduled time and join, nothing technical or complicated.",
  },
  {
    question: 'What should I bring to the workshop?',
    answer:
      "Just a notebook, a pen, and a fresh perspective. Many founders say this session helped them see their business differently, so come prepared to absorb, reflect, and take action.",
  },
  {
    question: 'Who is this workshop not for?',
    answer:
      "This may not be the right fit for you if you’re looking for motivation alone or if you’re not in a place to implement new strategies. It’s best suited for people who want to work on execution and are willing to act on what they learn.",
  },
 {
  "question": "When Will I Get The ₹15,000 Worth Of Bonus Ebooks?",
  "answer": "The bonus ebooks will be sent to your registered email address within 3 hours after attending the full workshop. If you don’t receive them within that time, please email <a href=\"mailto:contact@tajurba.com\" class=\"font-semibold text-[#E30613] underline ml-1\">contact@tajurba.com</a> with your name, phone number, and email ID so the team can resend them."
},

{
  "question": "What Will Be The Language Of The Workshop?",
    "answer": "The workshop will be conducted in simple English and Hindi."
},
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0); // First question open by default

  const toggleIndex = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="max-w-3xl mx-auto px-6 py-0 mb-[11rem] md:mb-[16rem]">
      <h2 className="text-[50px] md:text-[80px] text-center uppercase mb-0 lg:mb-10">FAQ</h2>

      <div className="divide-y divide-gray-300">
        {faqData.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={index} className="py-4">
              <button
                onClick={() => toggleIndex(index)}
                className="w-full flex justify-between items-start md:items-center text-left group"
              >
                <span
                  className={`text-base md:text-lg capitalize font-helvetica ${isOpen ? 'font-semibold' : 'font-medium'
                    }`}
                >
                  {item.question}
                </span>
                <span className="ml-4 mt-1 md:mt-0">
                  {isOpen ? (
                    <FaChevronUp className="text-black text-sm" />
                  ) : (
                    <FaChevronDown className="text-black text-sm" />
                  )}
                </span>
              </button>
              {isOpen && (
                <p className="text-sm md:text-base text-gray-700 mt-3 font-helvetica whitespace-pre-line">
                  {item.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Optional CTA at the bottom */}
      {/* <div className="text-center mt-10 text-sm text-gray-600 font-helvetica">
        Still got a question? Message <strong>“SUMMIT HELP”</strong> to{' '}
        <a href="tel:+919910036400" className="text-[#E31837] underline">
          +91 99100 36400
        </a>{' '}
        or email{' '}
        <a href="mailto:connect@sureshmansharamani.com" className="text-[#E31837] underline">
          connect@sureshmansharamani.com
        </a>
        .
      </div> */}

      {/* Footer */}
      <div className="text-center mt-10 text-sm md:text-base text-gray-500 font-helvetica border-t border-gray-200 pt-4">
        Suresh Mansharamani Coach - Copyright © 2025
      </div>

    </section>
  );
};

export default FAQ;
