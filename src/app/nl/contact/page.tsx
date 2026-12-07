import { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
    title: 'Contact | ColivingInBrussels',
    description: 'Neem contact op met het team van ColivingInBrussels. Meld een fout, stel een nieuwe coliving voor, of zeg gewoon hallo.',
    alternates: {
        canonical: 'https://colivinginbrussels.com/nl/contact',
        languages: {
            en: 'https://colivinginbrussels.com/contact',
            fr: 'https://colivinginbrussels.com/fr/contact',
            nl: 'https://colivinginbrussels.com/nl/contact',
            es: 'https://colivinginbrussels.com/es/contact',
        },
    },
};

export default function ContactPageNl() {
    return (
        <div className="container mx-auto py-20 px-4 max-w-2xl">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-text-dark">
                    Neem contact op
                </h1>
                <p className="text-xl text-text">
                    Een vraag, een fout gezien, of een coliving om voor te stellen? We horen graag van je.
                </p>
            </div>

            <div className="bg-white rounded-2xl border border-border shadow-sm p-8 md:p-10">
                <ContactForm locale="nl" />
            </div>

            <div className="mt-10 text-center text-sm text-gray-500">
                <p>Je kan ons ook rechtstreeks bereiken op <span className="text-primary font-medium">hello@colivinginbrussels.com</span></p>
                <p className="mt-2">We antwoorden doorgaans binnen 48 uur.</p>
            </div>
        </div>
    );
}
