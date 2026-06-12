import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Status Saver for WhatsApp",
  description:
    "Privacy policy for Status Saver for WhatsApp Android app. Learn how we handle your data.",
};

const LAST_UPDATED = "June 12, 2026";
const APP_NAME = "Status Saver for WhatsApp";
const DEVELOPER_NAME = "Kelvin Kipkoech Chepkwony";
const CONTACT_EMAIL = "chepkwonyke2@gmail.com";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-green-600 hover:text-green-700 font-medium text-sm"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Home
          </Link>
          <span className="text-xs text-gray-400">
            Last updated: {LAST_UPDATED}
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-10 space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">Privacy Policy</h1>
          <p className="text-gray-500">
            {APP_NAME} &mdash; Android Application
          </p>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-xl p-5 text-sm text-green-800">
          <strong>Summary:</strong> {APP_NAME} does not collect, transmit, or
          share any personal data. All operations happen entirely on your device.
          We do not have access to your WhatsApp messages, contacts, or media.
        </div>

        <Section title="1. Introduction">
          <p>
            Welcome to <strong>{APP_NAME}</strong> (&quot;the App&quot;,
            &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;), developed by{" "}
            <strong>{DEVELOPER_NAME}</strong>. This Privacy Policy explains how
            we handle information when you use our Android application.
          </p>
          <p>
            By installing and using the App, you agree to the practices
            described in this Privacy Policy. If you do not agree, please
            uninstall the App.
          </p>
        </Section>

        <Section title="2. What the App Does">
          <p>
            {APP_NAME} is a utility app that helps you view, play, and save
            WhatsApp status updates (photos and videos) shared by your WhatsApp
            contacts to your device&apos;s gallery. The App reads media files
            that WhatsApp stores in your device&apos;s local storage — it does
            not interact with WhatsApp servers, your WhatsApp account, or any
            external network resource on your behalf.
          </p>
          <ul>
            <li>Browse photo and video statuses from WhatsApp</li>
            <li>Play video statuses using the built-in media player</li>
            <li>Save selected status media to your device gallery</li>
          </ul>
        </Section>

        <Section title="3. Information We Do NOT Collect">
          <p>
            We want to be transparent: <strong>we collect no data</strong>. The
            App does not collect, store, transmit, or share:
          </p>
          <ul>
            <li>Personal information (name, email, phone number)</li>
            <li>WhatsApp messages, chats, or contact lists</li>
            <li>Location data</li>
            <li>Device identifiers or advertising IDs</li>
            <li>Usage analytics or crash reports sent to our servers</li>
            <li>Any media files you view or save</li>
          </ul>
          <p>
            All media accessed by the App resides exclusively on your local
            device and is never uploaded anywhere.
          </p>
        </Section>

        <Section title="4. Permissions Required">
          <p>
            The App requests the following Android permissions to function.
            These permissions are used solely on-device:
          </p>
          <div className="space-y-3 mt-2">
            <Permission
              name="READ_EXTERNAL_STORAGE / READ_MEDIA_IMAGES / READ_MEDIA_VIDEO"
              purpose="Required to read WhatsApp status media files stored in your device's local storage. No files are sent off your device."
            />
            <Permission
              name="WRITE_EXTERNAL_STORAGE"
              purpose="Required on Android 9 and below to save status media to your gallery. On Android 10+, scoped storage is used instead."
            />
            <Permission
              name="MANAGE_EXTERNAL_STORAGE (Android 11+)"
              purpose="Required on some Android 11+ devices to access the WhatsApp statuses folder, which is outside the app's scoped storage area. This permission is used only to read WhatsApp status files — not to access any other files on your device."
            />
          </div>
          <p className="mt-3">
            You can revoke these permissions at any time through your
            device&apos;s Settings &gt; Apps &gt; {APP_NAME} &gt; Permissions.
            Revoking storage permissions will prevent the App from functioning.
          </p>
        </Section>

        <Section title="5. WhatsApp and Third-Party Services">
          <p>
            {APP_NAME} is an independent utility and is not affiliated with,
            endorsed by, or connected to WhatsApp LLC or Meta Platforms, Inc.
            The App reads only the media files that WhatsApp stores locally on
            your device after you have viewed a status within the WhatsApp app.
          </p>
          <p>
            We do not integrate any third-party SDKs, analytics libraries,
            advertising networks, or crash-reporting services. There are no
            in-app purchases or account registration requirements.
          </p>
        </Section>

        <Section title="6. Data Storage and Security">
          <p>
            Since the App does not collect any data, there is no user data
            stored on our servers — because we have no servers involved in the
            App&apos;s operation. All processing happens locally on your Android
            device.
          </p>
          <p>
            Media files you choose to save are stored in your device&apos;s
            gallery using Android&apos;s standard MediaStore API, subject to
            your device&apos;s own security and encryption settings.
          </p>
        </Section>

        <Section title="7. Children's Privacy">
          <p>
            The App is not directed at children under the age of 13. We do not
            knowingly collect any personal information from children. Since the
            App collects no personal data from any user, no special risk exists
            regarding children&apos;s data. If you are a parent or guardian and
            believe your child has provided us with personal information, please
            contact us — though we do not anticipate this occurring given our
            no-data-collection design.
          </p>
        </Section>

        <Section title="8. Your Rights">
          <p>
            Because we do not collect any personal data, most data-subject
            rights (access, rectification, erasure, portability) are not
            applicable in the traditional sense. However:
          </p>
          <ul>
            <li>
              <strong>Deletion:</strong> Uninstalling the App removes all
              App-related data from your device. Any media you saved to your
              gallery will remain there until you delete it manually.
            </li>
            <li>
              <strong>Control:</strong> You control all media on your device.
              The App only reads files that WhatsApp has already stored locally.
            </li>
            <li>
              <strong>Transparency:</strong> If you have any questions about how
              the App works, please contact us using the details below.
            </li>
          </ul>
        </Section>

        <Section title="9. Compliance with Google Play Policies">
          <p>
            The App is published on the Google Play Store and complies with
            Google Play&apos;s Developer Program Policies, including the
            requirements around sensitive permissions (storage access). We use
            the minimum permissions necessary for the App to perform its core
            functionality. The App does not use permissions for purposes beyond
            what is described in this policy.
          </p>
        </Section>

        <Section title="10. Changes to This Privacy Policy">
          <p>
            We may update this Privacy Policy from time to time. Any changes
            will be reflected by an updated &quot;Last updated&quot; date at the
            top of this page. We encourage you to review this policy
            periodically. Continued use of the App after changes constitutes
            your acceptance of the revised policy.
          </p>
        </Section>

        <Section title="11. Contact Us">
          <p>
            If you have any questions, concerns, or requests regarding this
            Privacy Policy or the App&apos;s data practices, please contact us:
          </p>
          <div className="bg-gray-100 rounded-lg p-4 mt-2 text-sm space-y-1">
            <p>
              <strong>Developer:</strong> {DEVELOPER_NAME}
            </p>
            <p>
              <strong>Email:</strong>{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-green-600 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
            <p>
              <strong>App Name:</strong> {APP_NAME}
            </p>
            <p>
              <strong>Platform:</strong> Android (Google Play Store)
            </p>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            We aim to respond to all enquiries within 5 business days.
          </p>
        </Section>

        <div className="border-t border-gray-200 pt-6 text-center text-sm text-gray-400">
          <p>Last updated: {LAST_UPDATED}</p>
          <p className="mt-1">
            &copy; {new Date().getFullYear()} {DEVELOPER_NAME}. All rights
            reserved.
          </p>
          <Link
            href="/"
            className="mt-3 inline-block text-green-600 hover:underline"
          >
            &larr; Back to Home
          </Link>
        </div>
      </main>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-3">
      <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      <div className="text-gray-600 leading-relaxed space-y-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_a]:text-green-600 [&_a:hover]:underline">
        {children}
      </div>
    </section>
  );
}

function Permission({ name, purpose }: { name: string; purpose: string }) {
  return (
    <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
      <p className="font-mono text-xs font-semibold text-gray-800 mb-1">
        {name}
      </p>
      <p className="text-sm text-gray-600">{purpose}</p>
    </div>
  );
}
