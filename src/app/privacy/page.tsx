import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Privacy Policy | ColivingInBrussels',
    description: 'Privacy policy for ColivingInBrussels. How we collect, use, and protect your data.',
    alternates: {
        canonical: 'https://colivinginbrussels.com/privacy',
        languages: {
            en: 'https://colivinginbrussels.com/privacy',
            fr: 'https://colivinginbrussels.com/fr/privacy',
            nl: 'https://colivinginbrussels.com/nl/privacy',
            es: 'https://colivinginbrussels.com/es/privacy',
        },
    },
};

export default function PrivacyPage() {
    return (
        <div className="container mx-auto py-20 px-4 max-w-3xl">
            <h1 className="text-4xl font-bold font-heading mb-4 text-text-dark">Privacy Policy</h1>
            <p className="text-sm text-gray-500 mb-12">Last updated: December 2026</p>

            <div className="prose prose-gray max-w-none space-y-8">
                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">1. Information We Collect</h2>
                    <p className="text-text leading-relaxed">
                        ColivingInBrussels collects only the information necessary to provide our service. This includes:
                    </p>
                    <ul className="list-disc list-inside text-text space-y-2">
                        <li>Anonymous usage data via Google Analytics (page views, session duration)</li>
                        <li>Information you voluntarily provide via contact forms (name, email, message)</li>
                        <li>Your email address, if you choose to subscribe to our newsletter</li>
                    </ul>
                    <p className="text-text leading-relaxed">
                        We do not collect personal information without your explicit consent and we do not sell any data to third parties.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">2. Newsletter &amp; Email</h2>
                    <p className="text-text leading-relaxed">
                        If you subscribe to our newsletter, we collect and store your email address for the sole purpose of sending you occasional guides and updates about coliving in Brussels. We rely on your consent, given when you submit the signup form, as the lawful basis for this under the GDPR.
                    </p>
                    <p className="text-text leading-relaxed">
                        Your email address is stored and processed on our behalf by Resend (resend.com), our email service provider, acting as a data processor. We do not use it for any purpose other than the newsletter, and we never sell or share it with third parties for their own marketing.
                    </p>
                    <p className="text-text leading-relaxed">
                        You can unsubscribe at any time using the link in the footer of every newsletter email, or by contacting us at <span className="text-primary">hello@colivinginbrussels.com</span>. When you unsubscribe, we stop sending you emails and will delete your address from our mailing list on request. We keep your address only for as long as you remain subscribed.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">3. Cookies</h2>
                    <p className="text-text leading-relaxed">
                        We use cookies solely for analytics purposes (Google Analytics). These cookies help us understand how visitors use our website so we can improve it. No advertising or tracking cookies are used.
                    </p>
                    <p className="text-text leading-relaxed">
                        You can disable cookies at any time through your browser settings. This will not affect your ability to use the website.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">4. Third-Party Services</h2>
                    <p className="text-text leading-relaxed">
                        We use a small number of third-party services to run the site: Google Analytics for anonymous usage statistics, and Resend to deliver our contact-form and newsletter emails. These providers process data on our behalf under their own privacy terms.
                    </p>
                    <p className="text-text leading-relaxed">
                        Our website also links to third-party coliving operator websites. We are not responsible for the privacy practices of those sites. We recommend you read their privacy policies before sharing any personal information with them.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">5. Your Rights</h2>
                    <p className="text-text leading-relaxed">
                        Under GDPR, you have the right to access, correct, or delete any personal data we hold about you. To exercise these rights, contact us at <span className="text-primary">hello@colivinginbrussels.com</span>.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">6. Contact</h2>
                    <p className="text-text leading-relaxed">
                        For any privacy-related questions, please contact us at: <span className="text-primary font-medium">hello@colivinginbrussels.com</span>
                    </p>
                </div>
            </div>
        </div>
    );
}
