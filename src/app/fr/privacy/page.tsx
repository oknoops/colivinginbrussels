import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Politique de confidentialité | ColivingInBrussels',
    description: 'Politique de confidentialité de ColivingInBrussels. Comment nous collectons, utilisons et protégeons vos données.',
    alternates: {
        canonical: 'https://colivinginbrussels.com/fr/privacy',
        languages: {
            en: 'https://colivinginbrussels.com/privacy',
            fr: 'https://colivinginbrussels.com/fr/privacy',
            nl: 'https://colivinginbrussels.com/nl/privacy',
            es: 'https://colivinginbrussels.com/es/privacy',
        },
    },
};

export default function PrivacyPageFr() {
    return (
        <div className="container mx-auto py-20 px-4 max-w-3xl">
            <h1 className="text-4xl font-bold font-heading mb-4 text-text-dark">Politique de confidentialité</h1>
            <p className="text-sm text-gray-500 mb-12">Dernière mise à jour : décembre 2026</p>

            <div className="prose prose-gray max-w-none space-y-8">
                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">1. Informations que nous collectons</h2>
                    <p className="text-text leading-relaxed">
                        ColivingInBrussels ne collecte que les informations nécessaires à la fourniture de son service. Cela comprend :
                    </p>
                    <ul className="list-disc list-inside text-text space-y-2">
                        <li>Des données d&apos;usage anonymes via Google Analytics (pages vues, durée de session)</li>
                        <li>Les informations que vous nous fournissez volontairement via le formulaire de contact (nom, email, message)</li>
                        <li>Votre adresse email, si vous choisissez de vous inscrire à notre newsletter</li>
                    </ul>
                    <p className="text-text leading-relaxed">
                        Nous ne collectons aucune donnée personnelle sans votre consentement explicite et nous ne vendons aucune donnée à des tiers.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">2. Newsletter &amp; email</h2>
                    <p className="text-text leading-relaxed">
                        Si vous vous inscrivez à notre newsletter, nous collectons et conservons votre adresse email dans le seul but de vous envoyer de temps à autre des guides et des actualités sur le coliving à Bruxelles. Nous nous appuyons sur votre consentement, donné lors de l&apos;envoi du formulaire d&apos;inscription, comme base légale au titre du RGPD.
                    </p>
                    <p className="text-text leading-relaxed">
                        Votre adresse email est stockée et traitée pour notre compte par Resend (resend.com), notre prestataire d&apos;envoi d&apos;emails, agissant en tant que sous-traitant. Nous ne l&apos;utilisons à aucune autre fin que la newsletter, et nous ne la vendons ni ne la partageons jamais avec des tiers pour leur propre marketing.
                    </p>
                    <p className="text-text leading-relaxed">
                        Vous pouvez vous désinscrire à tout moment via le lien présent en bas de chaque email de la newsletter, ou en nous contactant à <span className="text-primary">hello@colivinginbrussels.com</span>. Lorsque vous vous désinscrivez, nous cessons de vous envoyer des emails et supprimons votre adresse de notre liste de diffusion sur demande. Nous ne conservons votre adresse que tant que vous restez inscrit.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">3. Cookies</h2>
                    <p className="text-text leading-relaxed">
                        Nous utilisons des cookies uniquement à des fins d&apos;analyse (Google Analytics). Ces cookies nous aident à comprendre comment les visiteurs utilisent notre site afin de l&apos;améliorer. Aucun cookie publicitaire ou de pistage n&apos;est utilisé.
                    </p>
                    <p className="text-text leading-relaxed">
                        Vous pouvez désactiver les cookies à tout moment dans les paramètres de votre navigateur. Cela n&apos;affectera pas votre utilisation du site.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">4. Services tiers</h2>
                    <p className="text-text leading-relaxed">
                        Nous utilisons un petit nombre de services tiers pour faire fonctionner le site : Google Analytics pour des statistiques d&apos;usage anonymes, et Resend pour l&apos;envoi des emails du formulaire de contact et de la newsletter. Ces prestataires traitent les données pour notre compte selon leurs propres conditions de confidentialité.
                    </p>
                    <p className="text-text leading-relaxed">
                        Notre site contient également des liens vers les sites des opérateurs de coliving. Nous ne sommes pas responsables des pratiques de confidentialité de ces sites. Nous vous recommandons de lire leurs politiques de confidentialité avant de leur communiquer des informations personnelles.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">5. Vos droits</h2>
                    <p className="text-text leading-relaxed">
                        Au titre du RGPD, vous avez le droit d&apos;accéder aux données personnelles que nous détenons à votre sujet, de les corriger ou de les supprimer. Pour exercer ces droits, contactez-nous à <span className="text-primary">hello@colivinginbrussels.com</span>.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">6. Contact</h2>
                    <p className="text-text leading-relaxed">
                        Pour toute question relative à la confidentialité, contactez-nous à : <span className="text-primary font-medium">hello@colivinginbrussels.com</span>
                    </p>
                </div>
            </div>
        </div>
    );
}
