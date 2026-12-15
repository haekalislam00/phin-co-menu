# Phin & Co Digital Menu

Starter website: responsive digital menu, category filters, cart, table number, notes, and WhatsApp checkout. Designed for deployment on Vercel.

## Edit the menu
Open `src/menu.js`. Each item has `id`, `name`, `category`, `price`, and `description`. Set `price` as a whole number in rupiah. Add `available: false` later if you want to extend the UI with sold-out states.

## Set the WhatsApp checkout number
Open `src/config.js` and replace `GANTI_DENGAN_NOMOR_WA_PHIN_CO` with the business WhatsApp number in international format, digits only. Example: `6281234567890`.

## Run locally
1. Install Node.js.
2. In this folder run `npm install`.
3. Run `npm run dev` and open the local address shown in the terminal.

## Deploy to Vercel
1. Create a GitHub account/repository and upload these project files.
2. Sign in to Vercel using GitHub and choose **Add New → Project**.
3. Import the repository. Vercel should detect Vite automatically.
4. Keep the build command `npm run build` and output directory `dist`, then click Deploy.
5. Vercel provides a public `.vercel.app` URL.

## QR codes per table
After deployment, create one QR code for each URL, for example:
- `https://YOUR-SITE.vercel.app/?table=01`
- `https://YOUR-SITE.vercel.app/?table=02`
- `https://YOUR-SITE.vercel.app/?table=03`

The table number is prefilled from the URL, but guests can edit it before checkout. QR codes only need to be created after the final Vercel URL is known.

## Important limitations
This starter sends the order summary to WhatsApp; it does **not** send orders directly into Olsera. Direct POS integration requires a supported Olsera API/integration and appropriate credentials. Confirm tax, service charge, order workflow, and final menu/prices before using it with customers.
