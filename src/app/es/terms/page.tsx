import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Términos de uso | ColivingInBrussels',
    description: 'Términos de uso de ColivingInBrussels. Léelos antes de usar nuestro sitio.',
    alternates: {
        canonical: 'https://colivinginbrussels.com/es/terms',
        languages: {
            en: 'https://colivinginbrussels.com/terms',
            fr: 'https://colivinginbrussels.com/fr/terms',
            nl: 'https://colivinginbrussels.com/nl/terms',
            es: 'https://colivinginbrussels.com/es/terms',
        },
    },
};

export default function TermsPageEs() {
    return (
        <div className="container mx-auto py-20 px-4 max-w-3xl">
            <h1 className="text-4xl font-bold font-heading mb-4 text-text-dark">Términos de uso</h1>
            <p className="text-sm text-gray-500 mb-12">Última actualización: diciembre de 2026</p>

            <div className="space-y-6">
                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">1. Aceptación de los términos</h2>
                    <p className="text-text leading-relaxed">
                        Al acceder a ColivingInBrussels y usarlo, aceptas quedar vinculado por estos términos de uso. Si no estás de acuerdo con estos términos, no uses este sitio.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">2. Exactitud de la información</h2>
                    <p className="text-text leading-relaxed">
                        ColivingInBrussels se esfuerza por ofrecer información exacta y actualizada sobre los espacios de coliving y los barrios de Bruselas. Sin embargo, no ofrecemos garantías sobre la integridad, fiabilidad o exactitud de esta información.
                    </p>
                    <p className="text-text leading-relaxed">
                        Los precios, la disponibilidad y los servicios pueden cambiar. Verifica siempre la información actualizada directamente con los operadores de coliving antes de tomar una decisión.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">3. Sin afiliación ni comisión</h2>
                    <p className="text-text leading-relaxed">
                        ColivingInBrussels es una plataforma de información independiente. No estamos afiliados a ninguno de los operadores de coliving que mostramos, no contamos con su respaldo y no recibimos ninguna compensación económica por su parte. Nuestras reseñas y clasificaciones reflejan nuestro criterio editorial independiente.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">4. Enlaces externos</h2>
                    <p className="text-text leading-relaxed">
                        Nuestro sitio contiene enlaces a sitios web de terceros. Estos enlaces se ofrecen únicamente por comodidad. No tenemos control sobre el contenido de esos sitios y no asumimos ninguna responsabilidad por ellos.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">5. Propiedad intelectual</h2>
                    <p className="text-text leading-relaxed">
                        Todo el contenido de ColivingInBrussels, incluidos los textos, las imágenes y el diseño, es de nuestra propiedad o nos ha sido concedido bajo licencia. No puedes reproducir ni redistribuir ningún contenido sin nuestro permiso por escrito.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">6. Contacto</h2>
                    <p className="text-text leading-relaxed">
                        Para cualquier pregunta sobre estos términos, contáctanos en: <span className="text-primary font-medium">hello@colivinginbrussels.com</span>
                    </p>
                </div>
            </div>
        </div>
    );
}
