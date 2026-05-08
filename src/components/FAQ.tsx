import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './FAQ.module.css';

const faqs = [
  {
    question: 'How does the 14-day free trial work?',
    answer:
      'Sign up with no credit card required and get full access to all Pro features for 14 days. At the end of your trial, you can choose a plan or continue with the free Starter tier.',
  },
  {
    question: 'Can I change my plan later?',
    answer:
      'Absolutely. You can upgrade, downgrade, or cancel your plan at any time from your account settings. Changes take effect immediately and billing is prorated.',
  },
  {
    question: 'What integrations do you support?',
    answer:
      'Lumina integrates with 200+ tools including GitHub, GitLab, Jira, Slack, Figma, Notion, Linear, Vercel, AWS, GCP, and many more. We also offer a public API for custom integrations.',
  },
  {
    question: 'Is my data secure?',
    answer:
      'Yes. We are SOC 2 Type II certified, encrypt all data at rest and in transit, and support SSO with SAML 2.0. We also offer data residency options for Enterprise customers.',
  },
  {
    question: 'Do you offer discounts for startups or non-profits?',
    answer:
      'Yes! We offer 50% off for qualifying startups (under 2 years old, under $1M ARR) and non-profits. Contact our sales team to apply.',
  },
  {
    question: 'What kind of support do you offer?',
    answer:
      'Starter plans get community support. Pro plans include priority email support with 4-hour response times. Enterprise customers get a dedicated success manager and 24/7 phone support.',
  },
];

type FAQItemProps = {
  question: string;
  answer: string;
};

function FAQItem({ question, answer }: FAQItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`${styles.item} ${open ? styles.itemOpen : ''}`}>
      <button
        className={styles.question}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span>{question}</span>
        <ChevronDown
          size={20}
          className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}
        />
      </button>
      {open && <div className={styles.answer}>{answer}</div>}
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>FAQ</span>
          <h2 className={styles.title}>Frequently asked questions</h2>
          <p className={styles.subtitle}>
            Can't find your answer? <a href="#" className={styles.link}>Chat with us</a>.
          </p>
        </div>
        <div className={styles.list}>
          {faqs.map((faq) => (
            <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}
