export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalDocument {
  title: string;
  sections: LegalSection[];
}

export const UPDATED = "30 November 2026";

export const PRIVACY: LegalDocument = {
  title: "Privacy policy",
  sections: [
  {
    "heading": "In short",
    "paragraphs": [
      "SilenDot keeps your details on your phone. There is no account and no ads. We never see, sell or share your details. The only usage figures we collect are anonymous counts: QR codes scanned in the app, by approximate place, and how often each shop’s counter code is used."
    ]
  },
  {
    "heading": "What stays on your phone",
    "paragraphs": [
      "Your profiles, businesses, saved profiles, photos and activity history are stored only on this phone, encrypted. The key is kept in your phone’s secure keystore."
    ]
  },
  {
    "heading": "What leaves your phone, and only when you ask",
    "paragraphs": [
      "Barcodes: they show the details you picked, so whoever scans them can read those details.",
      "Live share and phone-to-phone transfer: data passes through our relay server, encrypted end to end. The server only passes it along; it cannot read it and does not store it. A live share closes within minutes.",
      "To find a direct connection between phones, the app contacts public STUN servers run by Google and Cloudflare. Like any internet service, they see your phone’s IP address, but none of your details.",
      "Backup files: locked with a password you choose, and saved wherever you put them. Nobody, including us, can open a backup without that password.",
      "Google Drive backups, only if you connect Google Drive: you sign in with Google, and SilenDot saves backups, locked with your backup password, in a hidden app folder in your own Google Drive. Only SilenDot can see that folder, it keeps your latest 3 backups, and they never reach our server. Google’s privacy policy covers your Google account.",
      "Shop counter codes: when you scan a registered shop’s SilenDot code, the app asks our server for that shop’s name and the details it asks for. The shop sees only how many times a day its code was opened and used, never who scanned it or what you shared."
    ]
  },
  {
    "heading": "Scan counts",
    "paragraphs": [
      "When you scan a QR code in SilenDot, the app adds one to a count on your phone and sends the count to our server about once an hour: the date, the type of code (SilenDot, contact card, UPI or other) and whether the phone is Android or iPhone.",
      "Never sent: what the code contained, who you scanned, your name, a device or advertising ID, or your GPS location. The app does not ask for location.",
      "Our server works out the approximate country, state and city from your internet (IP) address, adds to that place’s daily total, and does not store the address. Totals are only ever seen grouped, and a city with fewer than 5 scans is not shown. Locations come from IP Geolocation by DB-IP."
    ]
  },
  {
    "heading": "Permissions",
    "paragraphs": [
      "Camera: only to scan codes. Images are not saved.",
      "Contacts: only when you tap Save to Phone Contacts, to add that one contact.",
      "Photos: only to pick a profile picture.",
      "Fingerprint or face: for app lock. Your phone checks it; SilenDot never sees it."
    ]
  },
  {
    "heading": "Deleting your data",
    "paragraphs": [
      "Delete anything inside the app, or uninstall SilenDot to remove everything. We hold no copy, so there is nothing for us to delete.",
      "Google Drive backups stay in your Drive until you delete them: in Google Drive open Settings, then Manage apps, then SilenDot, and choose Delete hidden app data."
    ]
  },
  {
    "heading": "Changes and contact",
    "paragraphs": [
      "If this policy changes, the new version will appear here with a new date.",
      "Questions? Email support@silendot.com."
    ]
  }
],
};

export const TERMS: LegalDocument = {
  title: "Terms of use",
  sections: [
  {
    "heading": "Using SilenDot",
    "paragraphs": [
      "SilenDot lets you share your details by showing a code instead of saying them aloud. Use it lawfully, and only store or share other people’s details with their permission."
    ]
  },
  {
    "heading": "Your data, your responsibility",
    "paragraphs": [
      "Your details live on your phone and in any backups you make. If you lose your phone without a backup, or forget your backup password, we cannot recover anything.",
      "Codes show what you picked. Check what you have ticked before you share."
    ]
  },
  {
    "heading": "Live share",
    "paragraphs": [
      "Live share needs an internet connection and our relay server. It may sometimes be unavailable; barcodes always work offline."
    ]
  },
  {
    "heading": "No warranty",
    "paragraphs": [
      "SilenDot is provided as it is, without warranties. To the extent the law allows, we are not liable for losses from using it."
    ]
  },
  {
    "heading": "Changes and contact",
    "paragraphs": [
      "We may update these terms; the new version will appear here with a new date.",
      "Questions? Email support@silendot.com."
    ]
  }
],
};
