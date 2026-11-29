# MuscleMacro Capstone Showcase Website

A responsive, static 4-page website for University of Utah CS capstone Demo Day.

## Preview
Open `index.html` in a browser. All four pages and the interactive tutorial work without a backend. Google Fonts are optional and fall back to system fonts when offline.

## Publish with GitHub Pages
1. Create a public GitHub repository, e.g. `musclemacro-site`.
2. Upload the contents of this folder to the repository root (not the enclosing folder).
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. Visit the Pages URL shown by GitHub. Test all four page links in an incognito browser window. Use that public URL in your Demo Day materials.

Alternatively publish these files on any static file host or your public CADE web space.

## IMPORTANT: Before the assignment deadline
- Six real screenshots are included in `assets/` and shown on the landing page and tutorial. Replace them if app screens change.
- Kaden, Justin, and Oliver portraits are included. Shreesh still needs a headshot.
- Complete Shreesh's biography to **150–250 words**. Confirm all personal role descriptions. Kaden's draft should also be reviewed.
- Email links are included for all four teammates; confirm each teammate is comfortable publishing their contact address.
- To enable APK download: create `downloads/` and place the approved APK at `downloads/musclemacro.apk`. In `script.js`, change `apkPath:''` to `apkPath:'downloads/musclemacro.apk'`.
- Verify that distributed APK can reach a production/public backend; an Android APK pointing at `localhost` will not reach a developer's laptop from a reviewer's phone.
- Check that every tutorial step accurately reflects the current build; remove or reword non-implemented features.
- Check the site on mobile and desktop, without requiring sign-in.

## Files
- `index.html`: About / landing page
- `team.html`: Team biographies and portrait placeholders
- `tutorial.html`: Interactive tutorial (buttons work)
- `download.html`: Download status and install instructions
- `styles.css`: Layout and responsive design
- `script.js`: Mobile menu, tutorial and APK link logic

There is no tracking, third-party JS dependency, or backend for this showcase. Only Google Fonts is fetched externally.

## Theme
The website uses a red-and-black theme throughout. Edit `styles.css` to adjust colors.

### Latest team update
Justin Urello’s headshot and 222-word biography have been added to `team.html`. Add Justin’s email/LinkedIn if available; the website still has placeholders for Oliver and Shreesh.

## Screenshots
Six original Android app screenshots were provided for the landing gallery and interactive tutorial: login, account creation, dashboard, exercises, meals and community. They are stored as compressed WebP files in `assets/`.


## Current installation path (Nov 2026)
Users register and verify their email at https://musclemacro.com, log in, open the profile icon (top-right on the website), then download the Android APK or add the web app to the iPhone home screen using Safari Share > Add to Home Screen. No APK is hosted in this showcase website.


The second installation screenshot on the Download and Tutorial pages has a red arrow and circle clearly indicating the profile button.
