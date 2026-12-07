'use client';

import { useState } from 'react';
import Link from 'next/link';

type Locale = 'en' | 'fr' | 'nl' | 'es';

const COPY: Record<Locale, {
    heading: string;
    sub: string;
    placeholder: string;
    button: string;
    sending: string;
    success: string;
    already: string;
    error: string;
    consent: string;
    privacy: string;
    privacyHref: string;
}> = {
    en: {
        heading: 'Get the Brussels coliving newsletter',
        sub: 'Occasional guides on coliving, neighborhoods, and settling in. No spam, unsubscribe anytime.',
        placeholder: 'you@email.com',
        button: 'Subscribe',
        sending: 'Signing you up...',
        success: 'You are in. Check your inbox for a welcome email.',
        already: 'You are already subscribed. Thanks for staying with us.',
        error: 'Something went wrong. Please try again.',
        consent: 'By subscribing you agree to receive emails from us. See our',
        privacy: 'Privacy Policy',
        privacyHref: '/privacy',
    },
    fr: {
        heading: 'Recevez la newsletter coliving de Bruxelles',
        sub: 'De temps en temps, des guides sur le coliving, les quartiers et l\'installation. Pas de spam, désinscription à tout moment.',
        placeholder: 'vous@email.com',
        button: 'S\'inscrire',
        sending: 'Inscription...',
        success: 'C\'est fait. Un email de bienvenue vous attend.',
        already: 'Vous êtes déjà inscrit. Merci de nous suivre.',
        error: 'Une erreur est survenue. Veuillez réessayer.',
        consent: 'En vous inscrivant, vous acceptez de recevoir nos emails. Voir notre',
        privacy: 'politique de confidentialité',
        privacyHref: '/fr/privacy',
    },
    nl: {
        heading: 'Ontvang de Brusselse coliving-nieuwsbrief',
        sub: 'Af en toe gidsen over coliving, buurten en landen in de stad. Geen spam, altijd uitschrijfbaar.',
        placeholder: 'jij@email.com',
        button: 'Inschrijven',
        sending: 'Bezig met inschrijven...',
        success: 'Gelukt. Check je inbox voor een welkomstmail.',
        already: 'Je bent al ingeschreven. Bedankt dat je erbij blijft.',
        error: 'Er ging iets mis. Probeer het opnieuw.',
        consent: 'Door in te schrijven ga je akkoord met het ontvangen van e-mails. Zie ons',
        privacy: 'privacybeleid',
        privacyHref: '/nl/privacy',
    },
    es: {
        heading: 'Recibe el boletín de coliving de Bruselas',
        sub: 'De vez en cuando, guías sobre coliving, barrios e instalación. Sin spam, cancela cuando quieras.',
        placeholder: 'tu@email.com',
        button: 'Suscribirse',
        sending: 'Suscribiendo...',
        success: 'Listo. Revisa tu correo para el email de bienvenida.',
        already: 'Ya estás suscrito. Gracias por seguir con nosotros.',
        error: 'Algo salió mal. Inténtalo de nuevo.',
        consent: 'Al suscribirte aceptas recibir nuestros emails. Consulta nuestra',
        privacy: 'política de privacidad',
        privacyHref: '/es/privacy',
    },
};

type Status = 'idle' | 'loading' | 'success' | 'already' | 'error';

export default function NewsletterSignup({
    locale = 'en',
    variant = 'footer',
}: {
    locale?: Locale;
    variant?: 'footer' | 'block';
}) {
    const t = COPY[locale];
    const [email, setEmail] = useState('');
    const [website, setWebsite] = useState(''); // honeypot
    const [status, setStatus] = useState<Status>('idle');

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (status === 'loading') return;
        setStatus('loading');
        try {
            const res = await fetch('/api/newsletter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, locale, website }),
            });
            const data = await res.json().catch(() => ({}));
            if (res.ok && data.ok) {
                setStatus(data.alreadySubscribed ? 'already' : 'success');
                setEmail('');
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    }

    const done = status === 'success' || status === 'already';
    const dark = variant === 'footer';

    const inputBase =
        'w-full px-4 py-3 rounded-lg text-sm outline-none transition-colors disabled:opacity-60';
    const inputCls = dark
        ? `${inputBase} bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:border-orange-400`
        : `${inputBase} bg-white border border-border text-text-dark placeholder-gray-400 focus:border-orange-400`;

    return (
        <div
            className={
                variant === 'block'
                    ? 'mt-16 rounded-2xl border border-border bg-background p-8 md:p-10 text-center'
                    : ''
            }
        >
            <h4
                className={
                    variant === 'block'
                        ? 'text-2xl font-bold font-heading mb-2 text-text-dark'
                        : 'text-lg font-bold font-heading mb-2 text-white'
                }
            >
                {t.heading}
            </h4>
            <p
                className={
                    variant === 'block'
                        ? 'text-gray-500 mb-6 max-w-md mx-auto'
                        : 'text-gray-400 text-sm mb-4 max-w-sm'
                }
            >
                {t.sub}
            </p>

            {done ? (
                <p
                    className={`text-sm font-medium ${
                        dark ? 'text-orange-400' : 'text-accent'
                    } ${variant === 'block' ? 'py-2' : ''}`}
                    role="status"
                >
                    {status === 'already' ? t.already : t.success}
                </p>
            ) : (
                <form
                    onSubmit={onSubmit}
                    className={
                        variant === 'block'
                            ? 'flex flex-col sm:flex-row gap-3 max-w-md mx-auto'
                            : 'flex flex-col sm:flex-row gap-3 max-w-sm'
                    }
                    noValidate
                >
                    <label htmlFor={`nl-email-${variant}`} className="sr-only">
                        {t.placeholder}
                    </label>
                    <input
                        id={`nl-email-${variant}`}
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.placeholder}
                        disabled={status === 'loading'}
                        className={inputCls}
                    />
                    {/* Honeypot: hidden from real users */}
                    <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        className="hidden"
                        aria-hidden="true"
                    />
                    <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="shrink-0 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors disabled:opacity-60"
                    >
                        {status === 'loading' ? t.sending : t.button}
                    </button>
                </form>
            )}

            {status === 'error' && (
                <p className="text-sm text-red-400 mt-3" role="alert">
                    {t.error}
                </p>
            )}

            {!done && (
                <p className={`text-xs mt-3 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
                    {t.consent}{' '}
                    <Link href={t.privacyHref} className="underline hover:text-orange-400">
                        {t.privacy}
                    </Link>
                    .
                </p>
            )}
        </div>
    );
}
