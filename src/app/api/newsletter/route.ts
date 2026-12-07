import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export const dynamic = 'force-dynamic';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const WELCOME = {
    en: {
        subject: 'Welcome to ColivingInBrussels',
        heading: 'You are in. Welcome.',
        body: 'Thanks for subscribing. We will send the occasional guide on coliving, neighborhoods, and settling into Brussels, nothing more. No spam, and you can unsubscribe from any email in one click.',
    },
    fr: {
        subject: 'Bienvenue chez ColivingInBrussels',
        heading: 'C\'est fait. Bienvenue.',
        body: 'Merci de votre inscription. On vous enverra de temps en temps un guide sur le coliving, les quartiers et l\'installation à Bruxelles, rien de plus. Pas de spam, et vous pouvez vous désinscrire en un clic depuis n\'importe quel email.',
    },
    nl: {
        subject: 'Welkom bij ColivingInBrussels',
        heading: 'Je zit erbij. Welkom.',
        body: 'Bedankt voor je inschrijving. We sturen af en toe een gids over coliving, buurten en landen in Brussel, meer niet. Geen spam, en je kan je in één klik uitschrijven via elke e-mail.',
    },
    es: {
        subject: 'Bienvenido a ColivingInBrussels',
        heading: 'Ya estás dentro. Bienvenido.',
        body: 'Gracias por suscribirte. Te enviaremos de vez en cuando alguna guía sobre coliving, barrios y cómo instalarte en Bruselas, nada más. Sin spam, y puedes darte de baja en un clic desde cualquier email.',
    },
} as const;

type Locale = keyof typeof WELCOME;

function pickLocale(input: unknown): Locale {
    return input === 'fr' || input === 'nl' || input === 'es' ? input : 'en';
}

export async function POST(request: Request) {
    const body = await request.json().catch(() => null);
    if (!body) {
        return NextResponse.json({ ok: false, error: 'Invalid request body' }, { status: 400 });
    }

    const { email, locale, website } = body as Record<string, string>;

    // Honeypot: a hidden field real visitors never fill in. Bots do, drop silently.
    if (website) {
        return NextResponse.json({ ok: true });
    }

    const clean = email?.trim().toLowerCase();
    if (!clean || !EMAIL_RE.test(clean)) {
        return NextResponse.json({ ok: false, error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const audienceId = process.env.RESEND_AUDIENCE_ID;
    if (!apiKey || !audienceId) {
        console.error('Newsletter not configured: RESEND_API_KEY and/or RESEND_AUDIENCE_ID missing');
        return NextResponse.json({ ok: false, error: 'The newsletter is not configured yet.' }, { status: 500 });
    }

    const resend = new Resend(apiKey);
    const loc = pickLocale(locale);

    // Add the subscriber to the Resend audience. Resend errors if the contact
    // already exists; treat that as success so re-subscribing is idempotent.
    const { error } = await resend.contacts.create({
        email: clean,
        audienceId,
        unsubscribed: false,
    });

    const alreadyExists = error && /already|exists/i.test(error.message || '');
    if (error && !alreadyExists) {
        console.error('Resend contacts.create failed:', error);
        return NextResponse.json({ ok: false, error: 'Could not sign you up. Please try again later.' }, { status: 502 });
    }

    // Send a one-off welcome email (non-fatal: the subscription already succeeded).
    const w = WELCOME[loc];
    try {
        await resend.emails.send({
            from: 'ColivingInBrussels <hello@form.colivinginbrussels.com>',
            to: clean,
            subject: w.subject,
            text: `${w.heading}\n\n${w.body}\n\nColivingInBrussels\nhttps://colivinginbrussels.com`,
        });
    } catch (e) {
        console.error('Welcome email failed (subscription still saved):', e);
    }

    return NextResponse.json({ ok: true, alreadySubscribed: !!alreadyExists });
}
