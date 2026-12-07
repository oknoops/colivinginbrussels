import { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
    title: 'Contact | ColivingInBrussels',
    description: 'Contactez l\'équipe de ColivingInBrussels. Signalez une erreur, proposez un nouveau coliving, ou dites-nous simplement bonjour.',
    alternates: {
        canonical: 'https://colivinginbrussels.com/fr/contact',
        languages: {
            en: 'https://colivinginbrussels.com/contact',
            fr: 'https://colivinginbrussels.com/fr/contact',
            nl: 'https://colivinginbrussels.com/nl/contact',
            es: 'https://colivinginbrussels.com/es/contact',
        },
    },
};

export default function ContactPageFr() {
    return (
        <div className="container mx-auto py-20 px-4 max-w-2xl">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-text-dark">
                    Contactez-nous
                </h1>
                <p className="text-xl text-text">
                    Une question, une erreur repérée, ou un coliving à nous suggérer ? Nous serions ravis de vous lire.
                </p>
            </div>

            <div className="bg-white rounded-2xl border border-border shadow-sm p-8 md:p-10">
                <ContactForm locale="fr" />
            </div>

            <div className="mt-10 text-center text-sm text-gray-500">
                <p>Vous pouvez aussi nous joindre directement à <span className="text-primary font-medium">hello@colivinginbrussels.com</span></p>
                <p className="mt-2">Nous répondons généralement sous 48 heures.</p>
            </div>
        </div>
    );
}
