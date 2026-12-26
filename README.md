# Ma's Market

Website for Ma's Market in Queens, New York: age gate, menu, delivery area check and bag.
Plain HTML, CSS and JavaScript. There is no build step.

## Change things

| To change | Edit |
| --- | --- |
| Hours, fees, license, address, phone, delivery ZIPs | `js/config.js` |
| Products, prices, sizes | `js/products.js` |
| Product photos | `img/` (4:3, about 640x480) |
| Words on the page | `index.html` |
| Colors and layout | `css/site.css` |

Run it on your computer with `npm start`. Run `npm run check` after changing the menu.

## Preview and live

The site is in preview until `js/config.js` has `live: true` **and** a license number, address and phone.
In preview it shows a banner, is hidden from Google, and checkout is a demo that sends nothing.

Once live:

- with `orderUrl` set, the menu buttons open your ordering provider
- without it, customers build a bag and call to order

New York requires delivery orders to be prepaid through your own site, app or phone line, so taking payment here needs a cannabis ordering provider such as Dutchie or Blaze. If you embed a provider's menu in the page, add its address to `Content-Security-Policy` in `_headers`.

## Put it online

Use a host that connects to this repo, such as Cloudflare Pages or Netlify. Leave the build command empty and set the output folder to `/`. Check the host's rules on licensed cannabis first.
Don't use GitHub Pages: its terms don't allow online stores.

## Before launch

- [ ] License number, address and phone in `js/config.js`
- [ ] Real menu and prices in `js/products.js`
- [ ] Photos of the actual packaged products
- [ ] Ma's photo and story in `index.html`
- [ ] Online ordering link, or a phone line ready to take orders
- [ ] Warnings and wording checked against 9 NYCRR Part 129 by a compliance person
- [ ] Remove `noindex` from `index.html`, set `live: true`, run `npm run check`
