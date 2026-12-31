import express from 'express';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DESTINATION_EMAIL = 'racheallorna@gmail.com';
const DATA_DIR = path.join(__dirname, 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');
const REFERRALS_FILE = path.join(DATA_DIR, 'referrals.json');
const SUBSCRIPTIONS_FILE = path.join(DATA_DIR, 'subscriptions.json');

interface StoredEnquiry {
  id: string;
  referenceCode: string;
  createdAt: string;
  status: 'New' | 'Contacted' | 'Proposal Sent' | 'Confirmed' | 'Archived';
  destinations: string[];
  departureDate: string;
  returnDate: string;
  dateFlexibility: 'Exact Dates' | '+/- 3 Days' | '+/- 1 Week' | 'Flexible Season';
  adults: number;
  children: number;
  accommodationStyle:
    | 'Budget Safari Accommodation'
    | 'Mid-Range Comfort (Average Price)'
    | 'Luxury Eco-Lodges'
    | 'Ultra-Luxury Private Villas';
  budgetPerPerson: string;
  currency: 'USD' | 'EUR' | 'GBP';
  wildlifeInterests: string[];
  fullName: string;
  email: string;
  phone: string;
  country: string;
  tourId?: string;
  tourTitle?: string;
  additionalRequests?: string;
  internalNotes?: string;
}

const SEED_ENQUIRIES: StoredEnquiry[] = [
  {
    id: 'seed-1',
    referenceCode: '54S-UG-9281',
    createdAt: '2026-10-23T14:32:00Z',
    status: 'New',
    destinations: ['Uganda', 'Rwanda'],
    departureDate: '2027-01-15',
    returnDate: '2027-01-24',
    dateFlexibility: '+/- 3 Days',
    adults: 2,
    children: 0,
    accommodationStyle: 'Luxury Eco-Lodges',
    budgetPerPerson: '$5,000 - $7,500',
    currency: 'USD',
    wildlifeInterests: ['Mountain Gorillas', 'Chimpanzees', 'Tree-Climbing Lions'],
    fullName: 'Dr. Marcus Vance & Eleanor Vance',
    email: 'm.vance@vanceresearch.org',
    phone: '+1 (415) 890-4421',
    country: 'United States',
    tourId: 'gorillas-savannah-uganda',
    tourTitle: 'Gorillas & Savannah — Uganda',
    additionalRequests:
      'Interested in securing 2 gorilla permits for Bwindi and celebrating our 25th wedding anniversary with a private bush dinner.',
    internalNotes: 'Client contacted via website. Requested quote for private Land Cruiser upgrade.'
  },
  {
    id: 'seed-2',
    referenceCode: '54S-EA-8840',
    createdAt: '2026-10-21T09:15:00Z',
    status: 'Proposal Sent',
    destinations: ['Kenya', 'Tanzania'],
    departureDate: '2027-08-10',
    returnDate: '2027-08-22',
    dateFlexibility: 'Exact Dates',
    adults: 4,
    children: 2,
    accommodationStyle: 'Ultra-Luxury Private Villas',
    budgetPerPerson: '$7,500 - $10,000+',
    currency: 'USD',
    wildlifeInterests: ['Great Migration', 'Hot Air Ballooning', 'Big Cats Photography'],
    fullName: 'Claire Thornton',
    email: 'cthornton@thorntonpartners.co.uk',
    phone: '+44 7911 123456',
    country: 'United Kingdom',
    tourId: 'great-migration-serengeti-mara',
    tourTitle: 'The Great Migration & Serengeti Wonders',
    additionalRequests:
      'Family of 6 traveling together. Children are aged 11 and 14. Looking for interconnecting luxury tents in northern Serengeti.',
    internalNotes: 'Drafted 12-day fly-in proposal. Awaiting confirmation on flight availability at Kogatende airstrip.'
  }
];

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJsonArray<T>(filePath: string, fallback: T[] = []): Promise<T[]> {
  await ensureDataDir();
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch {
    if (fallback.length > 0) {
      await fs.writeFile(filePath, JSON.stringify(fallback, null, 2), 'utf8');
    }
    return fallback;
  }
}

async function writeJsonArray<T>(filePath: string, items: T[]): Promise<void> {
  await ensureDataDir();
  await fs.writeFile(filePath, JSON.stringify(items, null, 2), 'utf8');
}

async function forwardEmailToRacheal(payload: {
  subject: string;
  replyTo: string;
  name: string;
  fields: Record<string, string>;
}): Promise<{ delivered: boolean; provider: string }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${DESTINATION_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: process.env.APP_URL || 'https://54safaris.com',
        Referer: process.env.APP_URL || 'https://54safaris.com'
      },
      body: JSON.stringify({
        _subject: payload.subject,
        _replyto: payload.replyTo,
        _template: 'table',
        _captcha: 'false',
        name: payload.name,
        email: payload.replyTo,
        ...payload.fields
      }),
      signal: controller.signal
    });

    clearTimeout(timeout);
    if (response.ok) {
      return { delivered: true, provider: 'formsubmit' };
    }
    return { delivered: false, provider: 'formsubmit' };
  } catch {
    clearTimeout(timeout);
    return { delivered: false, provider: 'local-store' };
  }
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      recipientEmail: DESTINATION_EMAIL,
      whatsapp: '+256764544719'
    });
  });

  // Get all stored enquiries
  app.get('/api/enquiries', async (_req, res) => {
    try {
      const enquiries = await readJsonArray<StoredEnquiry>(ENQUIRIES_FILE, SEED_ENQUIRIES);
      res.json({ enquiries });
    } catch (err) {
      console.error('Failed to read enquiries:', err);
      res.status(500).json({ error: 'Unable to load enquiries' });
    }
  });

  // Submit a safari inquiry or custom tour request
  app.post('/api/enquiries', async (req, res) => {
    try {
      const body = req.body ?? {};
      const fullName = String(body.fullName || body.name || '').trim();
      const email = String(body.email || '').trim();

      if (!fullName || !email || !email.includes('@')) {
        res.status(400).json({ error: 'Valid full name and email address are required.' });
        return;
      }

      const destinations: string[] = Array.isArray(body.destinations) && body.destinations.length > 0
        ? body.destinations.map((d: unknown) => String(d))
        : [String(body.destination || 'Uganda')];

      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const countryCode = destinations[0] ? destinations[0].slice(0, 2).toUpperCase() : 'AF';
      const newEnquiry: StoredEnquiry = {
        id: `enq-${Date.now()}`,
        referenceCode: `54S-${countryCode}-${randomSuffix}`,
        createdAt: new Date().toISOString(),
        status: 'New',
        destinations,
        departureDate: String(body.departureDate || 'Flexible'),
        returnDate: String(body.returnDate || 'To be determined'),
        dateFlexibility: body.dateFlexibility || '+/- 3 Days',
        adults: Number(body.adults) || 2,
        children: Number(body.children) || 0,
        accommodationStyle: body.accommodationStyle || 'Mid-Range Comfort (Average Price)',
        budgetPerPerson: String(body.budgetPerPerson || 'Custom'),
        currency: body.currency || 'USD',
        wildlifeInterests: Array.isArray(body.wildlifeInterests)
          ? body.wildlifeInterests.map((i: unknown) => String(i))
          : [],
        fullName,
        email,
        phone: String(body.phone || 'Not Provided'),
        country: String(body.country || 'Not Specified'),
        tourId: body.tourId ? String(body.tourId) : undefined,
        tourTitle: body.tourTitle ? String(body.tourTitle) : 'Custom Safari Inquiry',
        additionalRequests: body.additionalRequests ? String(body.additionalRequests) : ''
      };

      const existing = await readJsonArray<StoredEnquiry>(ENQUIRIES_FILE, SEED_ENQUIRIES);
      await writeJsonArray(ENQUIRIES_FILE, [newEnquiry, ...existing]);

      const mailResult = await forwardEmailToRacheal({
        subject: `Fifty4 Safaris Inquiry [${newEnquiry.referenceCode}]: ${newEnquiry.tourTitle} — ${fullName}`,
        replyTo: email,
        name: fullName,
        fields: {
          referenceCode: newEnquiry.referenceCode,
          destination: destinations.join(', '),
          tourTitle: newEnquiry.tourTitle || 'Custom Safari',
          phone: newEnquiry.phone,
          countryOfResidence: newEnquiry.country,
          travelDates: `${newEnquiry.departureDate} (${newEnquiry.dateFlexibility})`,
          travelers: `${newEnquiry.adults} Adults, ${newEnquiry.children} Children`,
          accommodation: newEnquiry.accommodationStyle,
          message: newEnquiry.additionalRequests || 'No extra notes provided.'
        }
      });

      res.status(201).json({
        success: true,
        enquiry: newEnquiry,
        deliveredTo: DESTINATION_EMAIL,
        emailForwarded: mailResult.delivered
      });
    } catch (err) {
      console.error('Failed to process enquiry:', err);
      res.status(500).json({ error: 'Failed to submit safari inquiry.' });
    }
  });

  // Dedicated Contact Us endpoint routing messages to racheallorna@gmail.com
  app.post('/api/contact', async (req, res) => {
    try {
      const body = req.body ?? {};
      const fullName = String(body.name || body.fullName || '').trim();
      const email = String(body.email || '').trim();
      const phone = String(body.phone || 'Not Provided').trim();
      const destination = String(body.destination || 'Uganda').trim();
      const message = String(body.message || '').trim();

      if (!fullName || !email || !email.includes('@') || !message) {
        res.status(400).json({ error: 'Please complete your name, email address, and message.' });
        return;
      }

      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const countryCode = destination.slice(0, 2).toUpperCase() || 'AF';
      const newEnquiry: StoredEnquiry = {
        id: `msg-${Date.now()}`,
        referenceCode: `54S-${countryCode}-${randomSuffix}`,
        createdAt: new Date().toISOString(),
        status: 'New',
        destinations: [destination],
        departureDate: 'Contact Us Inquiry',
        returnDate: 'N/A',
        dateFlexibility: 'Flexible Season',
        adults: 2,
        children: 0,
        accommodationStyle: 'Luxury Eco-Lodges',
        budgetPerPerson: 'Custom',
        currency: 'USD',
        wildlifeInterests: ['General East Africa Inquiry'],
        fullName,
        email,
        phone: phone || 'Not Provided',
        country: 'International',
        tourTitle: 'Contact Us Message',
        additionalRequests: message
      };

      const existing = await readJsonArray<StoredEnquiry>(ENQUIRIES_FILE, SEED_ENQUIRIES);
      await writeJsonArray(ENQUIRIES_FILE, [newEnquiry, ...existing]);

      const mailResult = await forwardEmailToRacheal({
        subject: `Contact Us Message [${newEnquiry.referenceCode}] from ${fullName} (${destination})`,
        replyTo: email,
        name: fullName,
        fields: {
          referenceCode: newEnquiry.referenceCode,
          phone,
          destination,
          message
        }
      });

      res.status(201).json({
        success: true,
        enquiry: newEnquiry,
        deliveredTo: DESTINATION_EMAIL,
        emailForwarded: mailResult.delivered
      });
    } catch (err) {
      console.error('Failed to process contact form:', err);
      res.status(500).json({ error: 'Unable to send contact message right now.' });
    }
  });

  // Update enquiry status / internal notes from staff portal
  app.patch('/api/enquiries/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const { status, internalNotes } = req.body ?? {};
      const existing = await readJsonArray<StoredEnquiry>(ENQUIRIES_FILE, SEED_ENQUIRIES);
      const updated = existing.map((item) => {
        if (item.id !== id) return item;
        return {
          ...item,
          status: status || item.status,
          internalNotes: internalNotes !== undefined ? String(internalNotes) : item.internalNotes
        };
      });
      await writeJsonArray(ENQUIRIES_FILE, updated);
      res.json({ success: true, enquiries: updated });
    } catch (err) {
      console.error('Failed to update enquiry:', err);
      res.status(500).json({ error: 'Failed to update enquiry.' });
    }
  });

  // Referral submission endpoint
  app.post('/api/referrals', async (req, res) => {
    try {
      const body = req.body ?? {};
      const yourName = String(body.yourName || '').trim();
      const yourContact = String(body.yourContact || '').trim();
      const friendName = String(body.friendName || '').trim();
      const friendContact = String(body.friendContact || '').trim();
      const destination = String(body.destination || 'Uganda').trim();
      const message = String(body.message || '').trim();

      if (!yourName || !friendName || !friendContact) {
        res.status(400).json({ error: 'Missing required referral fields.' });
        return;
      }

      const record = {
        id: `ref-${Date.now()}`,
        createdAt: new Date().toISOString(),
        yourName,
        yourContact,
        friendName,
        friendContact,
        destination,
        message
      };

      const existing = await readJsonArray<typeof record>(REFERRALS_FILE, []);
      await writeJsonArray(REFERRALS_FILE, [record, ...existing]);

      const mailResult = await forwardEmailToRacheal({
        subject: `Fifty4 Safaris Referral from ${yourName} -> ${friendName}`,
        replyTo: yourContact.includes('@') ? yourContact : DESTINATION_EMAIL,
        name: yourName,
        fields: {
          referrerName: yourName,
          referrerContact: yourContact,
          friendName,
          friendContact,
          destination,
          notes: message || 'None'
        }
      });

      res.status(201).json({
        success: true,
        referral: record,
        deliveredTo: DESTINATION_EMAIL,
        emailForwarded: mailResult.delivered
      });
    } catch (err) {
      console.error('Failed to save referral:', err);
      res.status(500).json({ error: 'Unable to submit referral.' });
    }
  });

  // VIP Mailing List subscription endpoint
  app.post('/api/subscribe', async (req, res) => {
    try {
      const body = req.body ?? {};
      const email = String(body.email || '').trim();
      const name = String(body.name || 'Safari Guest').trim();
      const phone = String(body.phone || 'Not Provided').trim();
      const interests = Array.isArray(body.interests) ? body.interests.join(', ') : '';
      const timeline = String(body.timeline || '').trim();

      if (!email || !email.includes('@')) {
        res.status(400).json({ error: 'A valid email address is required.' });
        return;
      }

      const record = {
        id: `sub-${Date.now()}`,
        createdAt: new Date().toISOString(),
        name,
        email,
        phone,
        interests,
        timeline
      };

      const existing = await readJsonArray<typeof record>(SUBSCRIPTIONS_FILE, []);
      await writeJsonArray(SUBSCRIPTIONS_FILE, [record, ...existing]);

      const mailResult = await forwardEmailToRacheal({
        subject: `New Fifty4 Safaris VIP Subscriber: ${name} (${email})`,
        replyTo: email,
        name,
        fields: {
          subscriberName: name,
          subscriberEmail: email,
          whatsapp: phone,
          timeline,
          interests
        }
      });

      res.status(201).json({
        success: true,
        subscription: record,
        deliveredTo: DESTINATION_EMAIL,
        emailForwarded: mailResult.delivered
      });
    } catch (err) {
      console.error('Failed to save subscription:', err);
      res.status(500).json({ error: 'Unable to complete subscription.' });
    }
  });

  const distDir = path.join(__dirname, 'dist');
  const isProduction =
    process.env.NODE_ENV === 'production' ||
    (!process.env.DEV_SERVER && fsSync.existsSync(path.join(distDir, 'index.html')));

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Fifty4 Safaris server running on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
