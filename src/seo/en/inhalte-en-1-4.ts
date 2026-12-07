import type { SeoSeite } from '../typen';

export const SEO_EN_1_4: Record<string, SeoSeite> = {
  '/en/linkedin-qr-code': {
    pfad: '/en/linkedin-qr-code',
    keywords: 'linkedin qr code, linkedin profile qr code, linkedin qr code generator',
    kategorie: 'qr',
    sprache: 'en',
    titel: 'LinkedIn QR Code Generator – Profile Link, Free',
    beschreibung: 'Create a LinkedIn QR code for your profile: paste the part of your profile URL and download. Free, no subscription, no sign-up, no expiry. PNG/SVG/EPS/JPEG.',
    h1: 'LinkedIn QR Code Generator – Link to Your Profile',
    einleitung: 'A LinkedIn QR code lets contacts open your profile with one scan, perfect for networking events, conferences and business cards. You only need the last part of your profile address.',
    schritte: [
      'Open your LinkedIn profile and copy the part after linkedin.com/in/.',
      'Paste it into the “Profile name (from URL)” field.',
      'Check the profile address shown in the preview.',
      'Set color and size, download the code and test it.',
    ],
    abschnitte: [
      {
        ueberschrift: 'Finding your profile name',
        absaetze: [
          'On LinkedIn your public profile address looks like https://linkedin.com/in/jane-doe-123abc. The part after /in/ is your profile name. You can edit it in your LinkedIn profile settings under the public profile URL, and a short, readable name makes a better code than a string of digits.',
          'The generator builds the full address from your entry. The code opens LinkedIn in the app if it is installed, otherwise in the browser. Visitors who are not signed in may see a limited view of your profile, depending on your visibility settings.',
        ],
      },
      {
        ueberschrift: 'Best uses at events and on paper',
        absaetze: [
          'At conferences and fairs a LinkedIn code on a badge, a slide or a roll-up banner replaces the awkward exchange of names and spellings. On a business card it gives people a way to connect that costs you no space for long URLs. In an email signature or a CV the code saves recruiters from searching.',
          'If you want to hand over contact details as well, combine this with the vCard QR code on the other side of the card: one code for your contact data, one for your professional profile.',
        ],
        liste: [
          'Shorten your profile URL before creating the code.',
          'Check your visibility settings for people outside your network.',
          'Add a short line, such as “Let’s connect”.',
          'Test the code with the LinkedIn app and the camera app.',
        ],
      },
      {
        ueberschrift: 'Printing advice',
        absaetze: [
          'A short profile name gives a code with fewer modules, which stays readable even at about 2 cm width. Use dark modules on a light background and leave a clear margin. If you change your profile name later, the old address stops working and printed codes become useless, so decide on your final name first.',
        ],
      },
      {
        ueberschrift: "Static code, no tracking",
        absaetze: [
          "The code points straight to your LinkedIn profile, so there is no scan counter and no redirect service in between. You will notice the effect in the number of new connection requests and profile views after an event.",
          "Since the code is static, finalize your profile address first. If you later change the custom part of your URL, the printed code leads to an error page, and the only fix is a new code.",
        ],
      },
      {
        ueberschrift: "Design tips",
        absaetze: [
          "Keep the design plain and professional: dark modules on white, a thin frame at most, and no busy background. If you use a logo in the center, keep it small and test the result with two phones. For a business card, about 2 cm is enough.",
        ],
      },
    ],
    faq: [
      {
        frage: 'What exactly do I enter?',
        antwort: 'Only the part after linkedin.com/in/ in your profile address, for example jane-doe-123abc.',
      },
      {
        frage: 'Can I link to a company page?',
        antwort: 'This generator is built for personal profiles. For a company page, copy its address and use the URL QR code.',
      },
      {
        frage: 'Can visitors see my profile without an account?',
        antwort: 'That depends on your public profile settings. Many visitors who are not signed in see a limited view.',
      },
      {
        frage: 'What if I change my profile name?',
        antwort: 'The old address stops working. Create a new code with the new name.',
      },
      {
        frage: 'Does the code expire?',
        antwort: 'No, it is static and valid as long as the profile exists under that address.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },

  '/en/x-twitter-qr-code': {
    pfad: '/en/x-twitter-qr-code',
    keywords: 'twitter qr code, x qr code, twitter profile qr code',
    kategorie: 'qr',
    sprache: 'en',
    titel: 'X (Twitter) QR Code Generator – Profile Link Free',
    beschreibung: 'Create a QR code for your X (Twitter) profile: enter your username and download. Free, no subscription, no sign-up, no expiry. Export as PNG, SVG, EPS or JPEG.',
    h1: 'X (Twitter) QR Code Generator – Link to Your Profile',
    einleitung: 'An X QR code opens your profile with one scan, so people can follow you without searching. Enter your username and the generator creates the address.',
    schritte: [
      'Enter your X “Username”, with or without the @.',
      'Check the profile address shown in the preview.',
      'Choose color, frame and size.',
      'Download the code and test it with your phone camera.',
    ],
    abschnitte: [
      {
        ueberschrift: 'What the code contains',
        absaetze: [
          'The code holds the address https://x.com/yourname. Scanning it opens X (formerly Twitter) in the app or in the browser and shows your profile. The @ is not part of the address, so the generator removes it if you type it.',
          'The code points to the username, not to the display name. If you change your username later, the old address stops working, and printed codes must be replaced.',
        ],
      },
      {
        ueberschrift: 'Use cases',
        absaetze: [
          'Journalists, speakers, developers, event organizers and brands use X codes on slides, badges, posters and business cards to grow their audience at live events. A code on the last slide of a talk is the quickest way for listeners to find you.',
          'For a specific post, thread or list, copy its address and use the URL QR code instead, since this generator links to the profile.',
        ],
        liste: [
          'Use the username exactly as shown on your profile.',
          'Mention the handle in text next to the code as a fallback.',
          'Use strong contrast and a clear margin.',
          'Test the code on iPhone and Android.',
        ],
      },
      {
        ueberschrift: 'Print and screen tips',
        absaetze: [
          'On slides, show the code large and for long enough, because people have to aim a phone at it from a distance. For print use SVG or EPS for sharp edges at any size. A short username makes a simpler code that scans reliably even when small.',
        ],
      },
      {
        ueberschrift: "Static code, no tracking",
        absaetze: [
          "The code points directly to your X profile, so there is no scan counter and no redirect in between. To see what a placement brings in, compare follower numbers and profile visits in your account analytics before and after an event.",
          "Because the code is static and cannot be repointed, settle on your final username before you print. If you rename the account, create a new code and replace the printed material. Printing the handle as text next to the code is a helpful fallback.",
          "Test the code with a phone that is not logged in to X, because that is what a new follower will experience: the public profile opens, and the follow button asks them to sign in.",
        ],
      },
      {
        ueberschrift: "Design for slides and print",
        absaetze: [
          "On a slide, give the code about a quarter of the slide height, with a white margin around it. People scan from a seat at the back of a room, so test it from several meters away before you present. On paper, a code of 2 to 3 cm is enough for a business card.",
        ],
      },
    ],
    faq: [
      {
        frage: 'Does the QR code work for the old twitter.com address?',
        antwort: 'The generator uses x.com. Old twitter.com addresses are redirected by the service, but new codes use the current domain.',
      },
      {
        frage: 'Do I need to type the @?',
        antwort: 'No. Enter the username with or without @.',
      },
      {
        frage: 'Can I link to a single post?',
        antwort: 'Not with this generator. Copy the post address and use the URL QR code.',
      },
      {
        frage: 'What if I change my username?',
        antwort: 'The old address no longer works. Create a new code with the new username.',
      },
      {
        frage: 'Does the code expire?',
        antwort: 'No, it is static and works as long as the profile exists under that username.',
      },
    ],
    zuletztGeaendert: '2026-12-07',
  },
};
