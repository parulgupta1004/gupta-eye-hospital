# Gupta Eye Hospital

A vanilla JavaScript website for Gupta Eye Hospital, Panchkula, built with Vite. Use Node.js 20.19 or newer in the 20.x release line, or Node.js 22.12 or newer.

## Run locally

```sh
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) or the URL Vite prints in the terminal.

## Build and deploy

```sh
npm ci
npm run build
```

Publish the generated `dist/` directory to a static host. In a hosting dashboard, set the build command to `npm run build` and the output directory to `dist`. To check the build locally, run `npm run preview` and open [http://localhost:4173](http://localhost:4173).

Set the hosting build environment variable `SITE_URL` to the public homepage URL, including any path where the site is hosted. Vite uses it to generate the canonical link, social preview URL and image, `sitemap.xml`, and `robots.txt`. For a site deployed under a subdirectory, serve or merge the generated `robots.txt` at the domain root. The default local build works without `SITE_URL`.

The GitHub Pages workflow deploys pushes to `main` after Pages is enabled. In the repository’s Pages settings, select **GitHub Actions** as the source. The workflow sets `SITE_URL` from the Pages configuration. For the first deployment, run **Deploy website to GitHub Pages** from the Actions tab or push to `main`.

## Updating the site

Edit `index.html` to update services, contact details, empanelments, conferences, publications and media coverage. The booking buttons dial the hospital’s published number. Confirm current consultation hours, phone number and scheme participation with the hospital before publishing. For each video in Media Coverage, use the same video ID in its embed and its direct YouTube link.

## Sources

- [Hospital profile](https://www.linkedin.com/company/gupta-eye-hospital-panchkula-chandigarh) for the founder, qualifications, establishment date and services.
- [Haryana Ophthalmological Society office bearers](https://haryanaophthalmologicalsociety.com/office-bearers.php) for Dr. Varun Gupta’s presidency.
- [President’s Message – AI – from promise to practice](https://www.ovid.com/jnls/hjop/fulltext/10.4103/hjoo.hjoo_52_26~presidents-message-ai-from-promise-to-practice) by Dr. Varun Gupta in the Haryana Journal of Ophthalmology.
- [CGHS Hospitals directory](https://cghshospitals.com/facility/gupta-eye-hospital-886) for the published telephone number, postcode, map listing and CGHS directory entry.
- [CoverTiger](https://www.covertiger.com/hospitals/gupta-eye-hospital-panchkula) for the street address and cashless insurer directory.
- [Gupta Eye Hospital introduction video](https://www.youtube.com/watch?v=a1TFNlIIWWo&t=4s) for the hospital exterior still on the homepage.
- [Gupta Eye Hospital end card](https://www.youtube.com/watch?v=a1TFNlIIWWo&t=105s) for the brand mark used in the header, footer, and favicon.
- [Gupta Eye Hospital on YouTube](https://www.youtube.com/@guptaeyehospital6024) for Dr. Varun Gupta’s portrait, the hospital introduction, and the cataract symptoms video.
- [AIOC 2026 scientific programme](https://abs.aios-scientificcommittee.org/view/14/aioc26/GP/36) for Dr. Varun Gupta’s listing as a session chairperson.
- [OPHTHAFEST 2026 programme](https://haryanaophthalmologicalsociety.com/assets/img/conferences/OPHTHAFEST2026_Program.pdf) for Dr. Varun Gupta’s session roles.
- [AIOS Scientific Committee Symposium, Haryana](https://aios-scientificcommittee.org/wp-content/uploads/2026/04/AIOS-Scientific-Committee-Symposiums-%40-State-Societies.pdf#page=19) for the symposium listing. The OPHTHAFEST programme identifies Dr. Varun Gupta as a panelist.
- [OPHTHAFEST 2025 programme](https://haryanaophthalmologicalsociety.com/assets/img/conferences/OPHTHAFEST2025_Program.pdf) for Dr. Varun Gupta’s listing as the speaker for the Dr. N. K. Taneja Oration.
- [COS EYECON 2019](https://chdoph.com/32nd-annual-conference/) for Dr. Varun Gupta’s listing on the Live Surgery Committee.
- DM Sans is distributed under the [SIL Open Font License](public/licenses/dm-sans.txt).
