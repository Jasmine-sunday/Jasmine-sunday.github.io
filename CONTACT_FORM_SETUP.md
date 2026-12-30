# Contact form automation

The form now posts to the active Make scenario **Portfolio contact form → Google Sheets + Gmail**. Make appends accepted submissions to **My Portfolio contact form → Sheet1** and emails `nqnhu1@gmail.com`. The message sets the visitor's email as Reply-To. The form reports success only after the Sheet and email steps complete.

## Scenario flow

1. **Webhooks → Custom webhook** receives `name`, `email`, `topic`, `message`, and the `company` honeypot field.
2. A filter continues only when `company` is empty.
3. **Google Sheets → Add a Row** writes `Received at`, `Name`, `Email`, `Topic`, and `Message` to the existing Sheet1 header columns.
4. **Gmail → Send an Email** sends Jasmine a new contact notification with the visitor's email as Reply-To.
5. **Webhooks → Webhook response** returns HTTP 200, `{"success":true}`, and the GitHub Pages CORS origin.

## Publish the website update

`js/contact-form.js` contains the Make webhook URL. Publish that file together with the updated `about.html`, `index.html`, and `css/about.css` for the live GitHub Pages form to use the scenario. Until those website files are published, the Make scenario is active but the live page still runs its currently published code.

The webhook URL is visible in the public page source. Do not put private API keys in the static site. The JavaScript checks the hidden honeypot too, while Make applies the same filter server-side.

## Test record

An end-to-end synthetic test succeeded: Make added a clearly labeled test row to Sheet1 and sent the notification email. The test row is retained as row 2 so it is easy to identify.
