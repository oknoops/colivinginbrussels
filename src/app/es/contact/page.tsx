import { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
    title: 'Contacto | ColivingInBrussels',
    description: 'Ponte en contacto con el equipo de ColivingInBrussels. Reporta un error, sugiere un nuevo coliving, o simplemente saluda.',
    alternates: {
        canonical: 'https://colivinginbrussels.com/es/contact',
        languages: {
            en: 'https://colivinginbrussels.com/contact',
            fr: 'https://colivinginbrussels.com/fr/contact',
            nl: 'https://colivinginbrussels.com/nl/contact',
            es: 'https://colivinginbrussels.com/es/contact',
        },
    },
};

export default function ContactPageEs() {
    return (
        <div className="container mx-auto py-20 px-4 max-w-2xl">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-text-dark">
                    Contacta con nosotros
                </h1>
                <p className="text-xl text-text">
                    ¿Tienes una pregunta, has visto un error, o quieres sugerir un coliving? Nos encantaría saber de ti.
                </p>
            </div>

            <div className="bg-white rounded-2xl border border-border shadow-sm p-8 md:p-10">
                <ContactForm locale="es" />
            </div>

            <div className="mt-10 text-center text-sm text-gray-500">
                <p>También puedes escribirnos directamente a <span className="text-primary font-medium">hello@colivinginbrussels.com</span></p>
                <p className="mt-2">Normalmente respondemos en 48 horas.</p>
            </div>
        </div>
    );
}
