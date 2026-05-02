import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: 'How do I create a new project?',
    a: 'Navigate to the Projects page and click "+ New Project". Fill in the project name and an optional description, then click "Create Project". You will automatically be added as the Admin.',
  },
  {
    q: 'How do I invite team members?',
    a: 'Open a project, then click the "Invite" button. Enter your colleague\'s email address and select their role (Member or Admin). They must already have a TaskFlow account with that email.',
  },
  {
    q: 'What is the difference between Admin and Member roles?',
    a: 'Admins can create and delete tasks, invite new members, and manage project settings. Members can view all tasks and update the status of tasks assigned to them.',
  },
  {
    q: 'How do I move a task between columns?',
    a: 'Click the status dropdown on any task card (shown at the bottom-right of the card). Select the new status — Intake, In Progress, or Archived — to move it to the corresponding column.',
  },
  {
    q: 'How do I change my password?',
    a: 'Go to Settings → Change Password. Enter your current password, then enter and confirm your new password. Your new password must be at least 6 characters.',
  },
  {
    q: 'Can I delete my account?',
    a: 'Yes. Navigate to Settings → Danger Zone and click "Delete Account". This action is permanent and will remove all your data from the system.',
  },
];

export default function Support() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    // In a real app this would POST to an API
    setSubmitted(true);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  }

  function toggleFaq(idx: number) {
    setOpenFaq(openFaq === idx ? null : idx);
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* ═══ Page Header ═══ */}
      <div className="px-6 md:px-12 py-10 md:py-14 hairline-b bg-card">
        <h1 className="font-serif text-4xl md:text-5xl font-light text-primary tracking-tight mb-2">
          Support
        </h1>
        <p className="text-base text-muted-foreground max-w-xl leading-relaxed">
          Frequently asked questions, resources, and contact information for editorial assistance.
        </p>
      </div>

      <div className="flex-1 px-6 md:px-12 py-8 bg-card">
        <div className="max-w-3xl space-y-12">

          {/* ═══ Quick Links ═══ */}
          <section>
            <div className="border-b-2 border-primary pb-2 mb-6">
              <h2 className="font-serif text-xl text-primary flex items-center gap-2">
                <span className="material-symbols-outlined text-[22px]">auto_stories</span>
                Quick Resources
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  icon: 'rocket_launch',
                  title: 'Getting Started',
                  desc: 'Learn the basics of creating projects and managing tasks.',
                },
                {
                  icon: 'groups',
                  title: 'Team Collaboration',
                  desc: 'How to invite members, assign roles, and work together.',
                },
                {
                  icon: 'dashboard_customize',
                  title: 'Kanban Board',
                  desc: 'Organize tasks with Intake, In Progress, and Archived columns.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="border border-border p-5 hover:bg-muted transition-colors group cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[28px] text-muted-foreground group-hover:text-primary transition-colors mb-3 block">
                    {item.icon}
                  </span>
                  <h3 className="font-serif text-base text-primary mb-1">{item.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ═══ FAQ Accordion ═══ */}
          <section>
            <div className="border-b-2 border-primary pb-2 mb-6">
              <h2 className="font-serif text-xl text-primary flex items-center gap-2">
                <span className="material-symbols-outlined text-[22px]">quiz</span>
                Frequently Asked Questions
              </h2>
            </div>
            <div className="flex flex-col">
              {faqs.map((faq, idx) => (
                <div key={idx} className="hairline-b">
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between py-4 px-2 hover:bg-muted/50 transition-colors text-left group"
                  >
                    <span className="font-serif text-base text-primary group-hover:text-secondary transition-colors pr-4">
                      {faq.q}
                    </span>
                    <span
                      className={`material-symbols-outlined text-[20px] text-muted-foreground transition-transform duration-300 flex-shrink-0 ${
                        openFaq === idx ? 'rotate-180' : ''
                      }`}
                    >
                      expand_more
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openFaq === idx ? 'max-h-40 pb-4' : 'max-h-0'
                    }`}
                  >
                    <p className="text-sm text-muted-foreground px-2 leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ═══ Contact Form ═══ */}
          <section>
            <div className="border-b-2 border-primary pb-2 mb-6">
              <h2 className="font-serif text-xl text-primary flex items-center gap-2">
                <span className="material-symbols-outlined text-[22px]">mail</span>
                Contact the Editorial Team
              </h2>
            </div>

            {submitted ? (
              <div className="px-4 py-8 bg-primary/5 border border-primary/20 text-center">
                <span className="material-symbols-outlined text-[32px] text-primary mb-3 block">
                  mark_email_read
                </span>
                <h3 className="font-serif text-lg text-primary mb-1">Message Received</h3>
                <p className="text-sm text-muted-foreground">
                  Thank you for reaching out. Our editorial team will respond within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-secondary text-sm font-semibold hover:underline underline-offset-4"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name" className="label-caps text-muted-foreground">
                      Your Name
                    </Label>
                    <Input
                      id="contact-name"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      required
                      placeholder="Jane Curator"
                      className="h-11 rounded-none border-border bg-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-email" className="label-caps text-muted-foreground">
                      Email
                    </Label>
                    <Input
                      id="contact-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      required
                      placeholder="you@example.com"
                      className="h-11 rounded-none border-border bg-background"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-message" className="label-caps text-muted-foreground">
                    Message
                  </Label>
                  <Textarea
                    id="contact-message"
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    required
                    rows={5}
                    placeholder="Describe your question or issue…"
                    className="rounded-none border-border bg-background resize-none"
                  />
                </div>
                <Button type="submit" className="rounded-none font-sans text-sm font-semibold">
                  Send Message →
                </Button>
              </form>
            )}
          </section>

          {/* ═══ Keyboard Shortcuts ═══ */}
          <section>
            <div className="border-b-2 border-primary pb-2 mb-6">
              <h2 className="font-serif text-xl text-primary flex items-center gap-2">
                <span className="material-symbols-outlined text-[22px]">keyboard</span>
                Keyboard Shortcuts
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { keys: 'G then D', action: 'Go to Dashboard' },
                { keys: 'G then P', action: 'Go to Projects' },
                { keys: 'G then S', action: 'Go to Settings' },
                { keys: 'N', action: 'New Entry / Task' },
              ].map((shortcut) => (
                <div
                  key={shortcut.keys}
                  className="flex items-center justify-between py-2 px-3 bg-muted/50 border border-border/50"
                >
                  <span className="text-sm text-muted-foreground">{shortcut.action}</span>
                  <kbd className="px-2 py-0.5 bg-card border border-border text-xs font-mono text-primary">
                    {shortcut.keys}
                  </kbd>
                </div>
              ))}
            </div>
          </section>

          {/* ═══ Version Info ═══ */}
          <section className="pb-8">
            <div className="hairline-t pt-6 flex items-center justify-between text-xs text-muted-foreground">
              <span>TaskFlow — Task Curator v1.0.0</span>
              <span>© 2024 TaskFlow Editorial</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
