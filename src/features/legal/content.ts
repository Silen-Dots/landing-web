export type LegalBlock =
  | { kind: "text"; text: string }
  | { kind: "subheading"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "note"; items: string[] };

export interface LegalSection {
  heading: string;
  blocks: LegalBlock[];
}

export interface LegalDocument {
  title: string;
  sections: LegalSection[];
}

export const COMPANY = "Vyomnexara Consulting LLP";
export const EFFECTIVE = "11 December 2026";
export const UPDATED = "12 December 2026";

export const PRIVACY: LegalDocument = {
  "title": "Privacy Policy",
  "sections": [
    {
      "heading": "In short",
      "blocks": [
        {
          "kind": "note",
          "items": [
            "<b>Your details stay on your phone.</b> SilenDot has no account, no sign-up, no ads and no tracking. We never see, sell or share the details you save.",
            "<b>You decide what leaves your phone.</b> Details are shared only when you show a code, send a live share, make a backup or save something yourself.",
            "<b>We collect only anonymous counts:</b> how many QR codes are scanned in the app per day, by code type and approximate city, so we can understand usage. Never what was scanned or who scanned it."
          ]
        }
      ]
    },
    {
      "heading": "1. Who we are",
      "blocks": [
        {
          "kind": "text",
          "text": "SilenDot is a mobile app that lets you share your name, phone numbers, email, address, links and business details by showing a barcode or QR code instead of saying them out loud. It is provided by Vyomnexara Consulting LLP, a limited liability partnership registered in India (“<b>we</b>”, “<b>us</b>”, “<b>our</b>”). LLPIN ADB-4169. Registered address: 1st Floor, 11, Global Tech Park, O'Shaughnessy Road, Richmond Town, Bengaluru 560025, Karnataka, India."
        },
        {
          "kind": "text",
          "text": "This policy explains what information the SilenDot app for Android and iPhone handles, where it goes and the choices you have. It applies to the app only. Our website has its own notice."
        }
      ]
    },
    {
      "heading": "2. Information stored only on your phone",
      "blocks": [
        {
          "kind": "text",
          "text": "Everything you save in SilenDot is kept on your phone, in the app’s private storage:"
        },
        {
          "kind": "list",
          "items": [
            "<b>Your profile:</b> name, phone numbers and which of them are on WhatsApp, email addresses, postal addresses, date of birth, gender, job title, company, work email, social and website links, custom fields you add, and a profile photo if you add one.",
            "<b>Businesses:</b> business name, owner name, GSTIN, PAN, TAN, phone numbers, email, website, billing address, social links and a photo or logo if you add one.",
            "<b>Contacts:</b> details of people you scan and choose to save. Contacts you delete stay in the app’s trash for 30 days.",
            "<b>Activity history</b> of what you added, changed, shared and backed up, kept for up to 90 days.",
            "<b>Unsaved form drafts</b>, kept for 14 days, and <b>app settings</b>."
          ]
        },
        {
          "kind": "text",
          "text": "Your details are encrypted on the phone. The encryption key is held in your phone’s secure keystore (Android Keystore or Apple Keychain). App settings, the email of a connected cloud account and scan counts waiting to be sent are kept in the app’s private storage."
        },
        {
          "kind": "text",
          "text": "App lock is always on. SilenDot asks for your phone’s fingerprint, face or screen-lock check when you open it and again after 15 minutes away. SilenDot never receives your fingerprint or face data; your phone only tells the app whether the check passed."
        },
        {
          "kind": "text",
          "text": "We do not have a copy of any of this information and cannot access it."
        }
      ]
    },
    {
      "heading": "3. When information leaves your phone",
      "blocks": [
        {
          "kind": "text",
          "text": "Information leaves your phone only when you take one of these actions:"
        },
        {
          "kind": "subheading",
          "text": "Billing Counter barcodes"
        },
        {
          "kind": "text",
          "text": "These barcodes contain the details you picked, readable by anyone who scans them. They are created on your phone and work without the internet. We are not involved and receive nothing. Show them only to the person you intend to share with."
        },
        {
          "kind": "subheading",
          "text": "Live QR sharing (Identity Hub)"
        },
        {
          "kind": "text",
          "text": "The live QR code contains only a one-time room code and a secret key, not your details. When someone scans it with SilenDot, their first name and a two-digit number are sent to your phone, encrypted, and you confirm by tapping the number their screen shows. Only then are your chosen details sent. They are encrypted on your phone (ChaCha20-Poly1305) and pass through our relay server, which forwards them without being able to read them and does not store them. A live code expires after 45 seconds."
        },
        {
          "kind": "subheading",
          "text": "Moving to a new phone"
        },
        {
          "kind": "text",
          "text": "Phone-to-phone transfer uses a four-digit code that lasts five minutes. Your data is encrypted end to end and passes through our relay server, which cannot read it and does not store it."
        },
        {
          "kind": "subheading",
          "text": "Backup files"
        },
        {
          "kind": "text",
          "text": "A backup file is locked with a password you choose (Argon2id key derivation and ChaCha20-Poly1305 encryption) and saved wherever you put it, such as your phone’s files, a cloud drive or your email. Nobody, including us, can open it without that password, and we cannot recover a forgotten password."
        },
        {
          "kind": "subheading",
          "text": "Cloud backups"
        },
        {
          "kind": "text",
          "text": "If you connect a cloud service, SilenDot saves password-locked backups to a private app folder in your own account: Google Drive on Android or iPhone, or iCloud on iPhone. You sign in with that service directly. SilenDot asks only for access to its own app folder (on Google Drive, the hidden app-data folder), not your other files. The account email is shown in the app so you know which account is connected. So that cloud backups, including automatic daily, weekly or monthly backups, can run without asking each time, the app keeps your backup password in your phone’s secure keystore. SilenDot keeps your newest three backups there. Backups go straight from your phone to your account and never pass through our servers. The provider cannot open them without your backup password. The provider’s own privacy policy covers your account with them."
        },
        {
          "kind": "subheading",
          "text": "Saving or sharing through other apps"
        },
        {
          "kind": "text",
          "text": "When you call, message or email a contact, your phone’s own app opens. When you share a code, file or link through your phone’s share sheet, the app you choose handles it under its own terms."
        },
        {
          "kind": "subheading",
          "text": "Support"
        },
        {
          "kind": "text",
          "text": "Support requests open your email app with a message addressed to us. Nothing is sent until you send it. We use what you send, including your email address, only to reply and to improve SilenDot."
        }
      ]
    },
    {
      "heading": "4. Anonymous scan counts",
      "blocks": [
        {
          "kind": "text",
          "text": "When you scan a QR code with SilenDot, the app adds one to a count on your phone and sends the counts to our server about once an hour. Each count contains only the date, the type of code (SilenDot, contact card or other), the number of scans and whether the phone is Android or iPhone. Counts that have not been sent yet are kept on your phone for up to 7 days."
        },
        {
          "kind": "text",
          "text": "<b>Never sent:</b> what the code contained, who or what you scanned, your name, any device or advertising identifier, or your GPS location. SilenDot does not ask for location permission."
        },
        {
          "kind": "text",
          "text": "Our server estimates the approximate country, state and city from the internet (IP) address of the request, adds the count to that place’s daily total and does not store the IP address with it. Totals are only used in aggregate, and in city-level statistics, cities with fewer than five scans in a day are not shown. Location estimates use IP Geolocation by DB-IP."
        }
      ]
    },
    {
      "heading": "5. Technical data our server sees",
      "blocks": [
        {
          "kind": "text",
          "text": "Like any internet service, our server receives your IP address and basic connection details (such as the time and the app version) when the app uses the relay or sends scan counts. We use this only to deliver the connection, keep the service secure and prevent abuse. Server logs are size-limited and overwritten automatically as new entries arrive, and are not used to identify you or build a profile."
        }
      ]
    },
    {
      "heading": "6. What we do not do",
      "blocks": [
        {
          "kind": "list",
          "items": [
            "No accounts, logins or user profiles on our side.",
            "No advertising, advertising identifiers or ad networks.",
            "No analytics or tracking SDKs, and no selling or renting of data.",
            "No uploading of your phone’s address book, photos or files.",
            "No location tracking."
          ]
        }
      ]
    },
    {
      "heading": "7. App permissions",
      "blocks": [
        {
          "kind": "list",
          "items": [
            "<b>Camera:</b> only to scan codes while the scanner is open. Camera images are not saved or sent.",
            "<b>Photos:</b> only when you pick a profile or business photo, or a picture of a code to scan. A profile or business photo is cropped and stored in the app; a picture you scan is read on the phone and not kept.",
            "<b>Notifications:</b> for birthday reminders of contacts you saved. Reminders are scheduled on your phone.",
            "<b>Fingerprint or face (biometrics):</b> for app lock, checked by your phone.",
            "<b>Internet:</b> for live sharing, phone-to-phone transfer, cloud backups and anonymous scan counts. Billing Counter barcodes and file backups work without it."
          ]
        },
        {
          "kind": "text",
          "text": "You can refuse or withdraw any permission in your phone’s settings. The related feature will stop working; the rest of the app keeps working."
        }
      ]
    },
    {
      "heading": "8. Your consent and choices",
      "blocks": [
        {
          "kind": "text",
          "text": "Because your details stay on your phone, you are in control. We process information only when you start an action: showing a code, sending a live share, connecting a cloud service, making a backup or saving a contact. You can stop at any time by not using that feature, disconnecting the cloud service in the app or deleting the data."
        },
        {
          "kind": "text",
          "text": "Store or share other people’s details only with their permission. When you save a contact you scanned, you are responsible for how you use it."
        }
      ]
    },
    {
      "heading": "9. Keeping and deleting your data",
      "blocks": [
        {
          "kind": "list",
          "items": [
            "<b>On your phone:</b> delete anything inside the app, use Sign out in the app menu to erase everything SilenDot keeps on the phone, or uninstall SilenDot. Sign out does not delete your cloud backups. We hold no copy, so there is nothing for us to delete.",
            "<b>Google Drive backups:</b> stay in your Drive until you delete them. In Google Drive open Settings, then Manage apps, then SilenDot, and choose Delete hidden app data.",
            "<b>iCloud backups:</b> on your iPhone open Settings, then your name, then iCloud, then Manage Account Storage, then SilenDot, and choose Delete Data.",
            "<b>Backup files</b> you saved elsewhere stay there until you delete them.",
            "<b>Anonymous scan counts</b> are aggregate totals that cannot be linked to you, so they are kept for statistics.",
            "<b>Emails</b> you send us are kept only as long as needed to help you and then deleted."
          ]
        }
      ]
    },
    {
      "heading": "10. Security",
      "blocks": [
        {
          "kind": "text",
          "text": "We protect data with on-device encryption, end-to-end encryption for live sharing and transfers, password-locked backups and encrypted (HTTPS and WSS) connections to our server. No method is perfectly secure, so please keep your phone locked, use a strong backup password and keep it somewhere safe."
        }
      ]
    },
    {
      "heading": "11. Children",
      "blocks": [
        {
          "kind": "text",
          "text": "SilenDot is meant for people aged 18 and over. Younger users should use it only with a parent or guardian’s involvement. We do not knowingly collect personal data from children, and since the app stores details only on the phone, we hold none."
        }
      ]
    },
    {
      "heading": "12. Service providers",
      "blocks": [
        {
          "kind": "text",
          "text": "SilenDot relies on these services when you use the related features:"
        },
        {
          "kind": "list",
          "items": [
            "Google (Google Drive and Google sign-in) and Apple (iCloud) for cloud backups you choose to connect.",
            "Google ML Kit, which reads codes from the camera on Android. Codes are read on the phone.",
            "DB-IP for approximate location estimates from IP addresses.",
            "Amazon Web Services (AWS), which hosts our relay and statistics server in Mumbai, India."
          ]
        },
        {
          "kind": "text",
          "text": "Each provider processes data under its own privacy policy. We do not share your details with anyone else."
        }
      ]
    },
    {
      "heading": "13. Your rights and grievances",
      "blocks": [
        {
          "kind": "text",
          "text": "Under India’s Digital Personal Data Protection Act, 2023 and other applicable law, you may ask about, correct or erase personal data we hold about you, withdraw consent and raise a grievance. As we do not store your details, most of these are done directly in the app. For anything else, or for a complaint, contact our Grievance Officer:"
        },
        {
          "kind": "note",
          "items": [
            "<b>Grievance Officer:</b> Vyomnexara Consulting LLP",
            "<b>Email:</b> support@silendot.com",
            "<b>Address:</b> Vyomnexara Consulting LLP, 1st Floor, 11, Global Tech Park, O'Shaughnessy Road, Richmond Town, Bengaluru 560025, Karnataka, India"
          ]
        },
        {
          "kind": "text",
          "text": "We will acknowledge your request within 7 days and respond within 30 days. If you are not satisfied, you may complain to the Data Protection Board of India."
        }
      ]
    },
    {
      "heading": "14. Changes to this policy",
      "blocks": [
        {
          "kind": "text",
          "text": "If this policy changes, we will update it in the app and on our website with a new date. If a change affects how your information is handled, we will tell you in the app before it takes effect."
        }
      ]
    },
    {
      "heading": "15. Contact",
      "blocks": [
        {
          "kind": "text",
          "text": "Questions about privacy? Email support@silendot.com."
        }
      ]
    }
  ]
};

export const TERMS: LegalDocument = {
  "title": "Terms of Use",
  "sections": [
    {
      "heading": "In short",
      "blocks": [
        {
          "kind": "note",
          "items": [
            "SilenDot is free to use. Use it lawfully and only share other people’s details with their permission.",
            "Your data lives on your phone and in backups you make. Keep your backup password safe: we cannot recover it.",
            "The app is provided as it is. Live features need the internet and may sometimes be unavailable."
          ]
        }
      ]
    },
    {
      "heading": "1. About these terms",
      "blocks": [
        {
          "kind": "text",
          "text": "These terms are an agreement between you and Vyomnexara Consulting LLP (“<b>we</b>”, “<b>us</b>”), the provider of the SilenDot app. By installing or using SilenDot you agree to these terms and to our Privacy Policy. If you do not agree, please do not use the app."
        }
      ]
    },
    {
      "heading": "2. Who can use SilenDot",
      "blocks": [
        {
          "kind": "text",
          "text": "You must be 18 or older, or use SilenDot with the involvement of a parent or guardian. You must be able to enter a binding agreement under the law that applies to you."
        }
      ]
    },
    {
      "heading": "3. What SilenDot does",
      "blocks": [
        {
          "kind": "text",
          "text": "SilenDot lets you save your own details and show them as barcodes or QR codes, share them live with people you meet, scan other people’s and shops’ codes, keep a list of contacts, and back up or move your data. Features may change, be added or be removed over time."
        }
      ]
    },
    {
      "heading": "4. Your licence to use the app",
      "blocks": [
        {
          "kind": "text",
          "text": "We give you a personal, non-exclusive, non-transferable, revocable licence to install and use SilenDot on devices you own or control, for personal and business use as described in these terms. The app is free; we may offer paid features in future, which will have clear prices and terms."
        }
      ]
    },
    {
      "heading": "5. Acceptable use",
      "blocks": [
        {
          "kind": "text",
          "text": "You agree not to:"
        },
        {
          "kind": "list",
          "items": [
            "save, share or use anyone else’s personal details without their permission, or in a way that breaks the law;",
            "pretend to be someone else, or create codes with false or misleading details;",
            "use SilenDot to harass, stalk, defraud, spam or harm anyone;",
            "interfere with, overload or attack our servers or the relay, or try to read other people’s live shares;",
            "copy, modify, reverse engineer or resell the app, except where the law expressly allows it;",
            "use automated tools to access our servers other than through the app."
          ]
        }
      ]
    },
    {
      "heading": "6. Your data and responsibilities",
      "blocks": [
        {
          "kind": "list",
          "items": [
            "Your details are stored on your phone and in backups you create. You are responsible for your phone, your app lock and your backups.",
            "If you lose your phone without a backup, or forget your backup password, your data cannot be recovered by anyone, including us.",
            "A code shows the details you picked. Check what is selected before you show or send it, and show barcodes only to the person billing you.",
            "You are responsible for the accuracy of the details you save, including business details such as GSTIN used on invoices.",
            "Contacts you save from other people remain their personal data. Use them only for the purpose they were shared for."
          ]
        }
      ]
    },
    {
      "heading": "7. Live features and third-party services",
      "blocks": [
        {
          "kind": "text",
          "text": "Live QR sharing and phone-to-phone transfer need an internet connection and our relay server. Cloud backups depend on Google or Apple. These may sometimes be slow or unavailable, and we do not guarantee they will always work. Billing Counter barcodes and file backups work without the internet. Your use of third-party services is governed by their own terms."
        },
        {
          "kind": "text",
          "text": "Whether a shop accepts SilenDot barcodes, and what it does with the details you show, is up to that shop. We are not responsible for a shop’s billing, invoices or handling of your details."
        }
      ]
    },
    {
      "heading": "8. Our rights",
      "blocks": [
        {
          "kind": "text",
          "text": "SilenDot, its name, logo, design and software belong to Vyomnexara Consulting LLP and its licensors. These terms do not give you any rights to them other than the licence above. If you send us feedback or ideas, we may use them freely without any obligation to you."
        }
      ]
    },
    {
      "heading": "9. Updates, suspension and ending",
      "blocks": [
        {
          "kind": "text",
          "text": "We may update the app, change or stop features, or stop offering SilenDot, with notice in the app where reasonably possible. We may block access to our servers for anyone who breaks these terms. You can stop using SilenDot at any time by uninstalling it. Sections that by their nature should continue, such as the disclaimers and limits on liability, survive after you stop."
        }
      ]
    },
    {
      "heading": "10. Disclaimer",
      "blocks": [
        {
          "kind": "text",
          "text": "SilenDot is provided “as is” and “as available”, without warranties of any kind, express or implied, including fitness for a particular purpose, uninterrupted operation, or that every scanner or device will read the codes. Use it at your own discretion."
        }
      ]
    },
    {
      "heading": "11. Limitation of liability",
      "blocks": [
        {
          "kind": "text",
          "text": "To the fullest extent the law allows, we are not liable for any indirect, incidental, special or consequential loss, or for loss of data, profits or business, arising from your use of SilenDot, including details you chose to share, lost phones, forgotten backup passwords or third-party services. Where liability cannot be excluded, our total liability is limited to INR 1,000 or the amount you paid us for the app in the previous 12 months, whichever is higher. Nothing in these terms limits rights you have under consumer protection law that cannot be waived."
        }
      ]
    },
    {
      "heading": "12. Indemnity",
      "blocks": [
        {
          "kind": "text",
          "text": "If you misuse SilenDot or break these terms or the law, and someone makes a claim against us because of it, you agree to cover the reasonable costs and losses that result."
        }
      ]
    },
    {
      "heading": "13. App stores",
      "blocks": [
        {
          "kind": "text",
          "text": "If you downloaded SilenDot from the Apple App Store or Google Play, their terms also apply. Apple and Google are not responsible for the app or its support, and Apple is a third-party beneficiary of these terms for apps downloaded from the App Store."
        }
      ]
    },
    {
      "heading": "14. Governing law and disputes",
      "blocks": [
        {
          "kind": "text",
          "text": "These terms are governed by the laws of India. We will first try to resolve any dispute informally; please email us. If that does not work, the courts of Bengaluru, Karnataka will have exclusive jurisdiction."
        }
      ]
    },
    {
      "heading": "15. Changes to these terms",
      "blocks": [
        {
          "kind": "text",
          "text": "We may update these terms. The new version will appear in the app and on our website with a new date. If a change is significant, we will tell you in the app. Continuing to use SilenDot after a change means you accept the updated terms."
        }
      ]
    },
    {
      "heading": "16. General",
      "blocks": [
        {
          "kind": "text",
          "text": "If any part of these terms is found unenforceable, the rest stays in effect. If we do not enforce a right straight away, we have not given it up. These terms and the Privacy Policy are the whole agreement between you and us about SilenDot."
        }
      ]
    },
    {
      "heading": "17. Contact",
      "blocks": [
        {
          "kind": "text",
          "text": "Questions about these terms? Email support@silendot.com or write to Vyomnexara Consulting LLP, 1st Floor, 11, Global Tech Park, O'Shaughnessy Road, Richmond Town, Bengaluru 560025, Karnataka, India."
        }
      ]
    }
  ]
};
