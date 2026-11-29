# Make This Portfolio Your Own

A portfolio project for middle school students, using **HTML and CSS only**.

## Your mission

Choose one of the five templates and turn it into a website about **you**. Keep the useful structure, but replace the example identity, writing, images, projects, and visual style with your own choices.

You do not need JavaScript.

## Project resources

- [Open the online template collection](https://portfolio-lop-hoc-toan-2026.cheeryamity256.chatgpt.site/) (access may require the owner's account).
- [Open the Figma designs](https://www.figma.com/design/drbmiIkNChFV6Su5QRFrvJ): desktop and mobile frames for all five templates.
- [Download all five templates](https://github.com/toanlion24/Web-Course-2/tree/main/dist/downloads/5-portfolio-html-css.zip).
- [Browse the collection source](https://github.com/toanlion24/Web-Course-2/tree/main/dist/index.html).

To work offline, download and unzip a template, then open its **index.html** in a browser. You do not need Node.js or an Internet connection to edit a template.

All starter content and code comments are in English. Replace the example writing with your own English text. You may keep the existing CSS class names and section IDs.

## Choose your starting template

| Template | Style | A good choice if you enjoy… | Source | Download |
| --- | --- | --- | --- | --- |
| Alex | Simple, purple, calm | Reading, writing, or clean designs | [Open folder](https://github.com/toanlion24/Web-Course-2/tree/main/dist/01-an-nhien) | [ZIP](https://github.com/toanlion24/Web-Course-2/tree/main/dist/downloads/01-an-nhien.zip) |
| Minh Anh | Bright, colorful, playful | Art, illustration, or graphic design | [Open folder](https://github.com/toanlion24/Web-Course-2/tree/main/dist/02-minh-anh) | [ZIP](https://github.com/toanlion24/Web-Course-2/tree/main/dist/downloads/02-minh-anh.zip) |
| Gia Huy | Dark background, mint green | Coding, games, or technology | [Open folder](https://github.com/toanlion24/Web-Course-2/tree/main/dist/03-gia-huy) | [ZIP](https://github.com/toanlion24/Web-Course-2/tree/main/dist/downloads/03-gia-huy.zip) |
| Khanh Linh | Gallery and magazine layout | Photography or visual storytelling | [Open folder](https://github.com/toanlion24/Web-Course-2/tree/main/dist/04-khanh-linh) | [ZIP](https://github.com/toanlion24/Web-Course-2/tree/main/dist/downloads/04-khanh-linh.zip) |
| Bao Nam | Green, natural, friendly | Nature, science, or community activities | [Open folder](https://github.com/toanlion24/Web-Course-2/tree/main/dist/05-bao-nam) | [ZIP](https://github.com/toanlion24/Web-Course-2/tree/main/dist/downloads/05-bao-nam.zip) |

You can choose any template, even if your interests are different.

## Work without Visual Studio on macOS or Windows

Visual Studio is not required. Choose one of the following editing options. All three let you change the complete HTML and CSS source.

### Option A TextEdit on macOS with no installation

1. Download and unzip a template in Finder. Make a working copy.
2. Open TextEdit. In TextEdit > Settings > Open and Save, enable the option to display HTML files as HTML code instead of formatted text.
3. Open index.html using TextEdit. If needed, choose Format > Make Plain Text. Do not save the page as rich text.
4. Open style.css in TextEdit as plain text too. When creating code files, turn off Smart Quotes and Smart Dashes under Edit > Substitutions.
5. Save with Command S. Keep the exact names index.html and style.css. If asked about an HTML extension, keep .html; do not add .txt.
6. Open the same index.html in Safari. After saving an edit, switch to Safari and press Command R.

If you see a formatted page in TextEdit instead of tags, check its HTML setting and reopen the file. [Apple TextEdit HTML guide](https://support.apple.com/guide/textedit/work-with-html-documents-txted0b6cd61/mac).

### Option B A browser editor with no desktop installation

1. Open [vscode.dev](https://vscode.dev/) in Chrome or Edge.
2. Choose Open Folder and select your unzipped working copy. Allow access to that selected folder if prompted.
3. Edit index.html and style.css, then save. Open index.html from Finder or File Explorer in a separate browser tab to preview it.
4. Save the source and refresh the preview after each change. No terminal or extension is needed for these static pages.

VS Code for the Web also supports Safari and Firefox, but opening a complete local folder depends on browser file system support. If Open Folder is unavailable, use TextEdit or another plain text editor. [Official browser editor guide](https://code.visualstudio.com/docs/remote/vscode-web).

### Option C Notepad on Windows with no installation

Open each source file with Notepad. Save with Control S and refresh the browser with Control R. When creating a file, choose All files and UTF-8, and use the exact filename index.html or style.css rather than a .txt filename.

### Common checks on every computer

- Work in an extracted folder, not inside a ZIP archive.
- Keep index.html, style.css, and assets together.
- Use a plain text or code editor rather than Word or Pages for source code.
- Check exact image names, including capital letters and file extensions.
- The editing pattern is Edit > Save > Refresh > Check.
- If using a school computer, keep your working copy in a location you can save and download.

## Task 1 — Set up your project

1. Download and unzip your chosen template.
2. Make a copy of the folder.
3. Rename your copy to **firstname-portfolio**.
4. Open **index.html** in a browser.
5. Open **index.html** and **style.css** in your code editor.
6. Make a small change, save the file, and refresh your browser.

**Success check:** Your edited page opens correctly.

### Files you will use

- **index.html:** Your content and page structure.
- **style.css:** Your colors, spacing, and layout.
- **assets/:** Images, illustrations, and offline fonts.
- **README.md:** Notes for the original template.
- **FIGMA.url:** A shortcut to the template's Figma frame.
- **LICENSE:** Permission to reuse the source.

## Task 2 — Plan your personal identity

Write your answers before editing the website:

- My display name:
- Three words that describe me:
- My main interests:
- Four skills I am learning:
- My favorite colors:
- The message I want visitors to remember:

Complete this sentence:

> My portfolio will show that I am __________ because __________.

Use your answers to guide your design and writing.

## Task 3 — Introduce yourself

Update these parts of **index.html**:

- The browser tab title inside the title element.
- The name or brand in the navigation.
- The small introduction above the main heading.
- The main heading inside the h1 element.
- The introduction paragraph.
- The name in the footer.
- Any image descriptions or accessibility labels that still use the example name.

Set the page language to English:

    <html lang="en">

Update the browser tab title:

    <title>Alex Nguyen | My Portfolio</title>

Write your own main heading. For example:

    <h1>
      Curious about the world.<br>
      <em>Ready to create.</em>
    </h1>

Write a short introduction of **30–50 words**.

Sentence starters:

> Hi! I'm __________.
>
> I enjoy __________ and __________.
>
> I am learning how to __________.
>
> This website shares __________.

**Success check:** Visitors can quickly understand who you are and what interests you.

## Task 4 — Write your “About Me” section

Replace the example biography with **60–100 words** about yourself.

Include:

- Two interests or hobbies.
- Something you enjoy learning.
- One personal strength.
- One goal for the future.

Replace the example skill labels with **at least four skills**.

Your skills can include drawing, creative writing, HTML, CSS, teamwork, problem solving, photography, or public speaking.

Use honest descriptions. It is fine to write **“Learning CSS”** instead of **“CSS expert.”**

**Success check:** Your biography and skills describe you.

## Task 5 — Add three personal projects

Replace all three example projects.

A project can be a school assignment, a drawing, a presentation, a Scratch game, a science experiment, or a website.

For **each project**, include:

1. **Title:** What is it called?
2. **Category:** Art, coding, science, writing, or another subject.
3. **Description:** Explain it in 30–50 words.
4. **Your contribution:** What did you do?
5. **What you learned:** Describe one skill or lesson.
6. **Image:** Use an image that represents the project.

Example:

> **Project:** My Reading Corner
>
> **Category:** HTML & CSS
>
> **Description:** I designed a small website about three books I enjoyed. Each book has a short introduction and a personal recommendation. I used different colors to help visitors find each section.
>
> **My contribution:** I wrote the text and built the page layout.
>
> **What I learned:** I learned how to use headings, links, and CSS spacing.

Update the text inside each expandable project section, too. Find its **details** and **summary** elements. Translate the summary label into English, such as **“Read about this project.”**

If a project is still an idea, label it **“Planned Project”**. Explain what you want to create.

**Success check:** All three project cards tell your own stories.

## Task 6 — Change the visual style

Open **style.css**. Find the color variables near the top:

    :root {
      --bg: #f4f8ff;
      --ink: #203047;
      --color: #275cc5;
      --accent: #dce8ff;
    }

Choose your own colors for:

- **--bg:** Page background.
- **--ink:** Main text.
- **--color:** Main accent and buttons.
- **--accent:** Highlighted sections.

Also change **at least two** of these:

- Heading size.
- Space between sections.
- Card corners.
- Button shape.
- Card borders.
- Grid spacing.

Make sure the text remains easy to read. Check button text against its background after changing colors.

**Success check:** Your design has a clear style that feels personal.

## Task 7 — Use your own images

Replace the main illustration and the three project images.

You may use:

- Your own drawings.
- Photos you took.
- Screenshots of your work.
- A simple avatar or initials.

Save your images in the **assets** folder. Use clear filenames:

    assets/
      my-avatar.png
      reading-project.jpg
      science-project.jpg
      drawing-project.png

The templates contain inline SVG illustrations. To replace the hero artwork, replace the existing **figure.hero-art** block with the following structure. Use your own filename, description, and caption:

    <figure class="hero-art">
      <img
        src="assets/my-avatar.png"
        alt="A cartoon avatar I drew"
      >
      <figcaption>Learning something new every day.</figcaption>
    </figure>

For project artwork, replace the existing artwork block, including its SVG, and keep the **project-art** class:

    <div class="project-art">
      <img
        src="assets/science-project.jpg"
        alt="My bean plant experiment after two weeks"
      >
    </div>

**Success check:** Every image loads and has a useful description.

## Task 8 — Personalize your learning journey

Replace the three example learning steps.

Describe:

1. Something you started learning.
2. Something you have practiced or completed.
3. Something you want to learn next.

Example:

> **My first steps:** I learned to build simple animations in Scratch.
>
> **What I am practicing:** I am creating web pages with HTML and CSS.
>
> **My next goal:** I want to make my pages work well on phones.

**Success check:** Your learning journey shows progress and a future goal.

## Task 9 — Update the navigation and contact section

Write all visible navigation labels and button text in English.

For example:

- About Me.
- My Projects.
- Contact.
- Explore My Work.
- Back to Top.

Also translate section headings, image captions, expandable project text, the footer, and accessibility labels such as **aria-label**. Update the page description in the **meta description** element to describe your portfolio in English.

You may keep the existing section IDs. A link and its destination must match:

    <a href="#projects">My Projects</a>

    <section id="projects">
      <!-- Project content -->
    </section>

For the contact section, use a teacher-approved contact address, or replace the email button with a link to your projects.

A **mailto:** link opens an email application. It does not send a message directly from the website.

**Success check:** Every menu item and button has a clear purpose and works correctly.

## Task 10 — Match your Figma design

Use the [Figma frames for your chosen template](https://www.figma.com/design/drbmiIkNChFV6Su5QRFrvJ) as a starting point.

In your own copy:

- Rename the design with your display name.
- Update the desktop and mobile versions.
- Replace the example name and main heading.
- Apply your new colors.
- Update the project titles and images.
- Match the main design choices in your HTML/CSS website.

**Success check:** Your Figma design and website clearly belong to the same portfolio.

## Task 11 — Test your website

Check your portfolio on a wide screen and at approximately **390 pixels wide**.

- [ ] The page has one main heading.
- [ ] All visible writing is in English.
- [ ] The example identity has been replaced.
- [ ] My biography describes me.
- [ ] My four skill labels are personal.
- [ ] My three projects have complete information.
- [ ] All images load.
- [ ] Image descriptions match the new images.
- [ ] Navigation links reach the correct sections.
- [ ] Project details open and close.
- [ ] Text is readable on a phone.
- [ ] The page does not scroll sideways.
- [ ] I can reach links and project details using the Tab key.
- [ ] My Figma design matches my website.

## What to submit

Submit:

1. Your complete project folder as a ZIP file.
2. Your Figma link.
3. One desktop screenshot.
4. One mobile screenshot.
5. A reflection of **80–120 words**.

Answer these questions in your reflection:

- Which template did you choose, and why?
- What did you change to make it yours?
- Which HTML or CSS change are you most proud of?
- What problem did you solve?
- What would you improve next?

**Keep the assets folder and license files in your submission.**

## Assessment — 100 points

| Area | Points |
| --- | ---: |
| Personal introduction, biography, skills, and journey | 25 |
| Three complete personal projects | 25 |
| Personal colors, images, and visual choices | 20 |
| Working navigation and responsive layout | 15 |
| Updated Figma design | 10 |
| Reflection and complete submission | 5 |
| **Total** | **100** |

## Optional challenges

Choose one or more:

- Add a fourth project.
- Create a new “My Hobbies” section.
- Design your own SVG illustration.
- Add a subtle CSS hover effect.
- Improve the layout for tablets.
- Add a print stylesheet.

**Final question:** If you removed your name from the page, would the writing, images, projects, and design still tell visitors something about you?

## Suggested lesson plan

| Lesson | Time | Focus |
| --- | --- | --- |
| 1 | 45–60 minutes | Choose a template, plan your identity, and write your introduction and biography. |
| 2 | 45–60 minutes | Personalize your projects, learning journey, images, and English labels. |
| 3 | 45–60 minutes | Change the visual style and update the Figma frames. |
| 4 | 45–60 minutes | Test desktop and mobile layouts, complete the reflection, and present your work. |

## Notes for teachers and maintainers

- The example characters, projects, and learning journeys are fictional teaching content.
- The Khanh Linh template uses original landscape SVG illustrations as placeholders. Students can replace them with their own photos.
- Addresses ending in **example.com** are placeholders. The templates have no backend for receiving messages.
- The Figma file contains ten editable reference frames: a 1280px desktop frame and a 390px mobile frame for each template. Image cropping in the Khanh Linh Figma frames may need manual adjustment; the final refinement was limited by the Figma Starter tool quota.
- Each template includes an English README.md and a complete editable ASSIGNMENT.md.
- Do not regenerate the templates while students are editing them. The content generator writes over template HTML and CSS.

For a local collection preview, with Node.js installed:

    npm start

Open **http://127.0.0.1:4173** in a browser.

To check the original reference templates:

    npm run check

The reference checks expect three project cards per template. Students who add a fourth project should use the assignment checklist to assess their customized work.

Maintenance tools:

- **tools/build-content.mjs:** Creates the original content and templates.
- **tools/download-fonts.mjs:** Downloads open fonts and their OFL licenses.
- **tools/figma-template.js** and **tools/figma-*.js:** Scripts for the Figma MCP environment; these are not regular Figma plugins.
- **tools/package-downloads.ps1:** Packages the downloadable template ZIP files.

The browser pages use HTML and CSS without JavaScript, frameworks, CDN libraries, or a required build step.

## License

The original HTML, CSS, documentation, and SVG illustrations are available under the [MIT License](https://github.com/toanlion24/Web-Course-2/blob/main/LICENSE).

Bundled DM Sans, Lora, and Space Mono fonts use the SIL Open Font License. Their license files are included in each template's **assets/fonts** folder.

The Figma designs reuse the Button component from Simple Design System. The HTML and CSS were written specifically for this teaching collection.
