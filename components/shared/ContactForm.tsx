'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Loader2, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';

type ContactFormProps = {
  showHeading?: boolean;
};

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  preferredDate: '',
  preferredMode: '',
  message: '',
};

export function ContactForm({ showHeading = true }: ContactFormProps) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [website, setWebsite] = useState(''); // honeypot, must stay empty
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  const minDate = today.toISOString().slice(0, 10);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) {
      e.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Please enter a valid email';
    }
    // Phone is optional, but if given it must look valid
    if (form.phone.trim() && !/^[\d\s+\-()]{10,15}$/.test(form.phone)) {
      e.phone = 'Please enter a valid phone number';
    }
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim()) e.message = 'Message is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, website }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        toast({
          title: 'Message sent',
          description: 'Thank you. The firm has received your enquiry.',
        });
        setForm(emptyForm);
        setErrors({});
      } else if (res.status === 400 && data.errors) {
        setErrors(data.errors);
      } else {
        toast({
          variant: 'destructive',
          title: 'Could not send message',
          description:
            data.error || 'Something went wrong. Please call or email us directly.',
        });
      }
    } catch {
      toast({
        variant: 'destructive',
        title: 'Network error',
        description: 'Please check your connection and try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  const update = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {showHeading && (
        <div className="mb-2">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-ink">
            Enquiries
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold text-primary">
            Request an Appointment
          </h3>
        </div>
      )}

      {/* Honeypot field: hidden from people, bots tend to fill it */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Your Name *</Label>
          <Input
            id="name"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="Your name"
            className={errors.name ? 'border-destructive' : ''}
          />
          {errors.name && <p role="alert" className="text-xs text-destructive">{errors.name}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Your Email *</Label>
          <Input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder="you@example.com"
            className={errors.email ? 'border-destructive' : ''}
          />
          {errors.email && <p role="alert" className="text-xs text-destructive">{errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number (optional)</Label>
          <Input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            placeholder="+91 98765 43210"
            className={errors.phone ? 'border-destructive' : ''}
          />
          {errors.phone && <p role="alert" className="text-xs text-destructive">{errors.phone}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="subject">Subject *</Label>
          <Input
            id="subject"
            value={form.subject}
            onChange={(e) => update('subject', e.target.value)}
            placeholder="e.g. Property dispute"
            className={errors.subject ? 'border-destructive' : ''}
          />
          {errors.subject && <p role="alert" className="text-xs text-destructive">{errors.subject}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="preferredDate">Preferred date</Label>
          <Input
            id="preferredDate"
            type="date"
            min={minDate}
            value={form.preferredDate}
            onChange={(e) => update('preferredDate', e.target.value)}
            className={errors.preferredDate ? 'border-destructive' : ''}
          />
          {errors.preferredDate && (
            <p role="alert" className="text-xs text-destructive">{errors.preferredDate}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="preferredMode">Preferred mode</Label>
          <select
            id="preferredMode"
            value={form.preferredMode}
            onChange={(e) => update('preferredMode', e.target.value)}
            className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="">No preference</option>
            <option value="Office visit">Office visit</option>
            <option value="Phone call">Phone call</option>
            <option value="Video call">Video call</option>
          </select>
          {errors.preferredMode && (
            <p role="alert" className="text-xs text-destructive">{errors.preferredMode}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message *</Label>
        <Textarea
          id="message"
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          placeholder="Briefly describe your legal matter..."
          rows={5}
          className={errors.message ? 'border-destructive' : ''}
        />
        {errors.message && <p role="alert" className="text-xs text-destructive">{errors.message}</p>}
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        Please do not send confidential documents or details through this form. To see how we
        handle what you submit, read our{' '}
        <Link href="/privacy-policy" className="font-medium text-primary underline">
          Privacy Policy
        </Link>
        .
      </p>

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="mr-2 h-4 w-4" />
            Submit
          </>
        )}
      </Button>
    </form>
  );
}
