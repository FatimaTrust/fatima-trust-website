# Fatima Trust — static nonprofit website

Built with plain HTML, CSS, and JavaScript. No Node packages, build tools, database, or PHP runtime required to host the final website. Edit the HTML and assets directly; the files are ready to serve.

## Hosting your domain
Upload the extracted files and assets folder into the document root for fatimatrust.org on your preferred static host, cPanel public_html folder, or other static hosting service. Use HTTPS. Open index.html via the site URL.

## Update official information
Edit assets/config.js:
- email and emailVerified (set true after confirming inbox ownership)
- phone / phoneNumber; whatsappDisplay / whatsappNumber (international digits)
- address and mapQuery (Google Maps search query or office address once confirmed)
- social links (actual Fatima Trust accounts)
- donation: bank, Easypaisa and JazzCash verified recipient details. Leave donationDetailsVerified false until ALL provided details are verified. No online payment gateway is connected.
- videos: add only Fatima Trust social-welfare video links. Example entry:
  { title: "Community food distribution", description: "Short description of the verified activity.", url: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID" }
  Standard YouTube watch, youtu.be, embed, live and shorts URLs are supported. The player loads on click. Only include trust-related welfare videos, not Majlis content.

## Connect contact form (email delivery)
1. Create an account at https://formspree.io/ and make a new form with an email address you control.
2. Copy the public endpoint, e.g. https://formspree.io/f/yourFormId, into formEndpoint in assets/config.js.
3. Upload changes and submit a test message. Confirm receipt in the chosen inbox and consider the provider's spam protection.
4. Review and update privacy.html to match actual data processing practices before going public.
No private API key should be embedded in static JavaScript. While the endpoint is empty, the form explicitly reports that messages have not been sent.

## Content and design
- Illustrative AI-created imagery represents possible welfare services; replace with consented, verified Trust photos as activities begin. No portrait of Fatima has been fabricated.
- National context includes dated, linked UNICEF and World Bank figures, not Fatima Trust's impact.
- The site uses native CSS and IntersectionObserver animations; prefers-reduced-motion disables animations.
- The pages are accessible via normal HTML links, with responsive navigation and layouts.
- Google Fonts, Maps and optional YouTube video embeds use third-party services. The website itself is static.
- Before launching publicly, verify all contact details, account details, organization registration and policies as appropriate.
