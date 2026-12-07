'use client';

import { useState, FormEvent } from 'react';

type Status = 'idle' | 'submitting' | 'success' | 'error';
type Locale = 'en' | 'fr' | 'nl' | 'es';

const COPY: Record<Locale, {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectDefault: string;
    optSuggest: string;
    optReport: string;
    optPartnership: string;
    optOther: string;
    messageLabel: string;
    messagePlaceholder: string;
    errorFallback: string;
    sending: string;
    send: string;
    successTitle: string;
    successBody: string;
}> = {
    en: {
        nameLabel: 'Your Name',
        namePlaceholder: 'Jane Smith',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'Subject',
        subjectDefault: 'Select a topic...',
        optSuggest: 'Suggest a coliving space',
        optReport: 'Report an inaccuracy',
        optPartnership: 'Partnership inquiry',
        optOther: 'Other',
        messageLabel: 'Message',
        messagePlaceholder: 'Tell us what is on your mind...',
        errorFallback: 'Something went wrong. Please try again.',
        sending: 'Sending...',
        send: 'Send Message',
        successTitle: 'Message sent',
        successBody: 'Thanks for reaching out, we typically respond within 48 hours.',
    },
    fr: {
        nameLabel: 'Votre nom',
        namePlaceholder: 'Jeanne Dupont',
        emailLabel: 'Adresse email',
        emailPlaceholder: 'vous@exemple.com',
        subjectLabel: 'Sujet',
        subjectDefault: 'Choisissez un sujet...',
        optSuggest: 'Suggérer un coliving',
        optReport: 'Signaler une erreur',
        optPartnership: 'Demande de partenariat',
        optOther: 'Autre',
        messageLabel: 'Message',
        messagePlaceholder: 'Dites-nous tout...',
        errorFallback: 'Une erreur est survenue. Veuillez réessayer.',
        sending: 'Envoi...',
        send: 'Envoyer le message',
        successTitle: 'Message envoyé',
        successBody: 'Merci de nous avoir écrit, nous répondons généralement sous 48 heures.',
    },
    nl: {
        nameLabel: 'Je naam',
        namePlaceholder: 'Jan Janssens',
        emailLabel: 'E-mailadres',
        emailPlaceholder: 'jij@voorbeeld.com',
        subjectLabel: 'Onderwerp',
        subjectDefault: 'Kies een onderwerp...',
        optSuggest: 'Een coliving voorstellen',
        optReport: 'Een fout melden',
        optPartnership: 'Samenwerkingsvraag',
        optOther: 'Andere',
        messageLabel: 'Bericht',
        messagePlaceholder: 'Vertel ons wat je bezighoudt...',
        errorFallback: 'Er ging iets mis. Probeer het opnieuw.',
        sending: 'Versturen...',
        send: 'Bericht versturen',
        successTitle: 'Bericht verstuurd',
        successBody: 'Bedankt voor je bericht, we antwoorden doorgaans binnen 48 uur.',
    },
    es: {
        nameLabel: 'Tu nombre',
        namePlaceholder: 'Juana Pérez',
        emailLabel: 'Dirección de email',
        emailPlaceholder: 'tu@ejemplo.com',
        subjectLabel: 'Asunto',
        subjectDefault: 'Elige un tema...',
        optSuggest: 'Sugerir un coliving',
        optReport: 'Reportar un error',
        optPartnership: 'Consulta de colaboración',
        optOther: 'Otro',
        messageLabel: 'Mensaje',
        messagePlaceholder: 'Cuéntanos qué tienes en mente...',
        errorFallback: 'Algo salió mal. Inténtalo de nuevo.',
        sending: 'Enviando...',
        send: 'Enviar mensaje',
        successTitle: 'Mensaje enviado',
        successBody: 'Gracias por escribirnos, normalmente respondemos en 48 horas.',
    },
};

export default function ContactForm({ locale = 'en' }: { locale?: Locale }) {
    const t = COPY[locale];
    const [status, setStatus] = useState<Status>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus('submitting');
        setErrorMessage('');

        const form = e.currentTarget;
        const data = Object.fromEntries(new FormData(form).entries());

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            const json = await res.json();
            if (!res.ok || !json.ok) {
                throw new Error(t.errorFallback);
            }
            setStatus('success');
            form.reset();
        } catch {
            setStatus('error');
            setErrorMessage(t.errorFallback);
        }
    }

    if (status === 'success') {
        return (
            <div className="text-center py-10">
                <p className="text-2xl mb-2">✓</p>
                <h2 className="text-xl font-bold font-heading text-text-dark mb-2">{t.successTitle}</h2>
                <p className="text-text">{t.successBody}</p>
            </div>
        );
    }

    return (
        <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Honeypot, hidden from real visitors, bots tend to fill every field */}
            <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                className="absolute -left-[9999px] w-px h-px overflow-hidden"
                aria-hidden="true"
            />

            <div>
                <label htmlFor="name" className="block text-sm font-semibold text-text-dark mb-2">
                    {t.nameLabel}
                </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder={t.namePlaceholder}
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors text-text-dark"
                />
            </div>

            <div>
                <label htmlFor="email" className="block text-sm font-semibold text-text-dark mb-2">
                    {t.emailLabel}
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder={t.emailPlaceholder}
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors text-text-dark"
                />
            </div>

            <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-text-dark mb-2">
                    {t.subjectLabel}
                </label>
                <select
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors text-text-dark bg-white"
                >
                    <option value="">{t.subjectDefault}</option>
                    <option value={t.optSuggest}>{t.optSuggest}</option>
                    <option value={t.optReport}>{t.optReport}</option>
                    <option value={t.optPartnership}>{t.optPartnership}</option>
                    <option value={t.optOther}>{t.optOther}</option>
                </select>
            </div>

            <div>
                <label htmlFor="message" className="block text-sm font-semibold text-text-dark mb-2">
                    {t.messageLabel}
                </label>
                <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder={t.messagePlaceholder}
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors text-text-dark resize-none"
                />
            </div>

            {status === 'error' && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">{errorMessage}</p>
            )}

            <button
                type="submit"
                disabled={status === 'submitting'}
                className="btn btn-primary w-full py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
            >
                {status === 'submitting' ? t.sending : t.send}
            </button>
        </form>
    );
}
