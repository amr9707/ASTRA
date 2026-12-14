# ASTRA | أسترا

Arabic RTL solar system portal built with React 19, React Router, Vite and Tailwind CSS 4. The integrated project uses Omar’s dashboard and comparison table, Islam’s Earth, Mars and Jupiter pages, Hamza’s Sun, Milky Way and About pages, and Amr’s logo and three Stitch designs. The original Saturn.HTML is preserved separately.

## Run locally

Use Node 24 and run `npm ci` followed by `npm run dev`. Open the URL printed by Vite. Run `npm run build` and `npm run preview` to check the production bundle. Both Vite commands provide the local API. Serving the dist folder alone requires a separate API and SPA route fallback.

## Features

- The dashboard shows eight planets, three featured destinations, a comparison table and a favorites filter. Visit /planet/saturn, /planet/uranus and /planet/neptune for the Stitch pages.
- The usePlanets hook loads GET /api/planets from src/data/planets.js through Vite middleware. To use a hosted Mocki endpoint, set VITE_MOCKI_URL in .env.local to a URL returning the same eight-element JSON array in solar order and restart Vite.
- useAccount handles registration, sign-in, session checks, logout and protected favorites. Choose تسجيل الدخول and إنشاء حساب جديد to create an account with an email and at least eight password characters. Hearts on the dashboard toggle saved planets.
- Local demo accounts use scrypt password hashes and store favorites in .astra/users.json, excluded from Git. The HttpOnly session cookie lasts up to a day. Restarting Vite clears active sessions. Use test credentials. Public deployment needs a production account service, HTTPS, abuse protection and durable session storage.
- The contact form validates locally and does not deliver email.

## Credits

Planet textures come from the student repository, credited to James Hastings-Trew’s [Planet Pixel Emporium](https://planetpixelemporium.com/planets.html). Other illustrations come from the supplied designs, the Sun page assets and the team’s Unsplash links.
