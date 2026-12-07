import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Política de privacidad | ColivingInBrussels',
    description: 'Política de privacidad de ColivingInBrussels. Cómo recopilamos, usamos y protegemos tus datos.',
    alternates: {
        canonical: 'https://colivinginbrussels.com/es/privacy',
        languages: {
            en: 'https://colivinginbrussels.com/privacy',
            fr: 'https://colivinginbrussels.com/fr/privacy',
            nl: 'https://colivinginbrussels.com/nl/privacy',
            es: 'https://colivinginbrussels.com/es/privacy',
        },
    },
};

export default function PrivacyPageEs() {
    return (
        <div className="container mx-auto py-20 px-4 max-w-3xl">
            <h1 className="text-4xl font-bold font-heading mb-4 text-text-dark">Política de privacidad</h1>
            <p className="text-sm text-gray-500 mb-12">Última actualización: diciembre de 2026</p>

            <div className="prose prose-gray max-w-none space-y-8">
                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">1. Información que recopilamos</h2>
                    <p className="text-text leading-relaxed">
                        ColivingInBrussels solo recopila la información necesaria para prestar su servicio. Esto incluye:
                    </p>
                    <ul className="list-disc list-inside text-text space-y-2">
                        <li>Datos de uso anónimos a través de Google Analytics (páginas vistas, duración de la sesión)</li>
                        <li>La información que nos facilitas voluntariamente mediante el formulario de contacto (nombre, email, mensaje)</li>
                        <li>Tu dirección de email, si decides suscribirte a nuestro boletín</li>
                    </ul>
                    <p className="text-text leading-relaxed">
                        No recopilamos datos personales sin tu consentimiento explícito y no vendemos ningún dato a terceros.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">2. Boletín &amp; email</h2>
                    <p className="text-text leading-relaxed">
                        Si te suscribes a nuestro boletín, recopilamos y almacenamos tu dirección de email con el único fin de enviarte de vez en cuando guías y novedades sobre coliving en Bruselas. Nos basamos en tu consentimiento, otorgado al enviar el formulario de suscripción, como base legal según el RGPD.
                    </p>
                    <p className="text-text leading-relaxed">
                        Tu dirección de email se almacena y se trata por cuenta nuestra por Resend (resend.com), nuestro proveedor de envío de emails, que actúa como encargado del tratamiento. No la usamos para ningún fin distinto del boletín, y nunca la vendemos ni la compartimos con terceros para su propio marketing.
                    </p>
                    <p className="text-text leading-relaxed">
                        Puedes darte de baja en cualquier momento mediante el enlace al final de cada email del boletín, o contactándonos en <span className="text-primary">hello@colivinginbrussels.com</span>. Cuando te das de baja, dejamos de enviarte emails y eliminamos tu dirección de nuestra lista de envío si lo solicitas. Solo conservamos tu dirección mientras sigas suscrito.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">3. Cookies</h2>
                    <p className="text-text leading-relaxed">
                        Usamos cookies únicamente con fines analíticos (Google Analytics). Estas cookies nos ayudan a entender cómo usan nuestro sitio los visitantes para poder mejorarlo. No se usan cookies publicitarias ni de seguimiento.
                    </p>
                    <p className="text-text leading-relaxed">
                        Puedes desactivar las cookies en cualquier momento desde la configuración de tu navegador. Esto no afectará a tu uso del sitio.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">4. Servicios de terceros</h2>
                    <p className="text-text leading-relaxed">
                        Usamos un pequeño número de servicios de terceros para hacer funcionar el sitio: Google Analytics para estadísticas de uso anónimas, y Resend para enviar los emails del formulario de contacto y del boletín. Estos proveedores tratan los datos por cuenta nuestra según sus propias condiciones de privacidad.
                    </p>
                    <p className="text-text leading-relaxed">
                        Nuestro sitio también contiene enlaces a los sitios web de los operadores de coliving. No somos responsables de las prácticas de privacidad de esos sitios. Te recomendamos leer sus políticas de privacidad antes de compartir cualquier dato personal con ellos.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">5. Tus derechos</h2>
                    <p className="text-text leading-relaxed">
                        Según el RGPD, tienes derecho a acceder a los datos personales que tenemos sobre ti, a corregirlos o a eliminarlos. Para ejercer estos derechos, contáctanos en <span className="text-primary">hello@colivinginbrussels.com</span>.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">6. Contacto</h2>
                    <p className="text-text leading-relaxed">
                        Para cualquier pregunta relacionada con la privacidad, contáctanos en: <span className="text-primary font-medium">hello@colivinginbrussels.com</span>
                    </p>
                </div>
            </div>
        </div>
    );
}
