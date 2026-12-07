import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Conditions d\'utilisation | ColivingInBrussels',
    description: 'Conditions d\'utilisation de ColivingInBrussels. À lire avant d\'utiliser notre site.',
    alternates: {
        canonical: 'https://colivinginbrussels.com/fr/terms',
        languages: {
            en: 'https://colivinginbrussels.com/terms',
            fr: 'https://colivinginbrussels.com/fr/terms',
            nl: 'https://colivinginbrussels.com/nl/terms',
            es: 'https://colivinginbrussels.com/es/terms',
        },
    },
};

export default function TermsPageFr() {
    return (
        <div className="container mx-auto py-20 px-4 max-w-3xl">
            <h1 className="text-4xl font-bold font-heading mb-4 text-text-dark">Conditions d&apos;utilisation</h1>
            <p className="text-sm text-gray-500 mb-12">Dernière mise à jour : décembre 2026</p>

            <div className="space-y-6">
                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">1. Acceptation des conditions</h2>
                    <p className="text-text leading-relaxed">
                        En accédant à ColivingInBrussels et en l&apos;utilisant, vous acceptez d&apos;être lié par les présentes conditions d&apos;utilisation. Si vous n&apos;acceptez pas ces conditions, veuillez ne pas utiliser ce site.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">2. Exactitude des informations</h2>
                    <p className="text-text leading-relaxed">
                        ColivingInBrussels s&apos;efforce de fournir des informations exactes et à jour sur les espaces de coliving et les quartiers de Bruxelles. Toutefois, nous ne donnons aucune garantie quant à l&apos;exhaustivité, la fiabilité ou l&apos;exactitude de ces informations.
                    </p>
                    <p className="text-text leading-relaxed">
                        Les prix, les disponibilités et les équipements peuvent changer. Vérifiez toujours les informations à jour directement auprès des opérateurs de coliving avant de prendre une décision.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">3. Aucune affiliation ni commission</h2>
                    <p className="text-text leading-relaxed">
                        ColivingInBrussels est une plateforme d&apos;information indépendante. Nous ne sommes affiliés à aucun des opérateurs de coliving que nous présentons, nous ne sommes pas sponsorisés par eux et nous ne percevons aucune rémunération de leur part. Nos avis et classements reflètent notre jugement éditorial indépendant.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">4. Liens externes</h2>
                    <p className="text-text leading-relaxed">
                        Notre site contient des liens vers des sites tiers. Ces liens sont fournis uniquement pour votre commodité. Nous n&apos;avons aucun contrôle sur le contenu de ces sites et n&apos;en assumons aucune responsabilité.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">5. Propriété intellectuelle</h2>
                    <p className="text-text leading-relaxed">
                        Tout le contenu de ColivingInBrussels, y compris les textes, les images et le design, nous appartient ou nous est concédé sous licence. Vous ne pouvez reproduire ni redistribuer aucun contenu sans notre autorisation écrite.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">6. Contact</h2>
                    <p className="text-text leading-relaxed">
                        Pour toute question concernant ces conditions, contactez-nous à : <span className="text-primary font-medium">hello@colivinginbrussels.com</span>
                    </p>
                </div>
            </div>
        </div>
    );
}
