// Shared instructions for the website, offline assignment, and student handout.
export const editorMarkdown = `## Work without Visual Studio on macOS or Windows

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
`;

const tasks = [
  ['Set up your project', 'Download a template, unzip it, make a copy named firstname-portfolio, and open index.html and style.css in a plain text editor.'],
  ['Plan your identity', 'Choose your display name, interests, four skills, three projects, and a color palette. Write one sentence about what your portfolio should communicate.'],
  ['Introduce yourself', 'Update the page title, description, navigation brand, main heading, introduction, and footer. Write a 30 to 50 word introduction.'],
  ['Write about yourself', 'Write a 60 to 100 word biography with two interests, a strength, and a future goal. Replace at least four skill labels.'],
  ['Personalize three projects', 'For each project, add a title, category, 30 to 50 word description, image, contribution, and learning outcome. Label unfinished ideas as planned projects.'],
  ['Change the visual style', 'Edit the color variables in :root and at least two design details, such as heading size, card corners, borders, or spacing.'],
  ['Use your own images', 'Replace the hero artwork and the three project images. Store image files in assets and write accurate alt descriptions.'],
  ['Describe your learning journey', 'Explain what you started learning, what you are practicing now, and what you want to learn next.'],
  ['Check navigation and contact', 'Update all visible English labels and accessibility descriptions. Keep href targets matched with section IDs. Use an appropriate contact link or link to your projects.'],
  ['Update your Figma copy', 'Personalize the desktop and mobile frames so the name, colors, images, and projects match your website.'],
  ['Test and submit', 'Test on a wide screen and at about 390px. Check images, links, project details, keyboard navigation, and horizontal overflow. Submit the complete folder, Figma link, screenshots, and reflection.'],
];

export function guideHtml(figma) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="A complete English guide to editing your student portfolio, including macOS TextEdit and browser editor options.">
  <title>Portfolio Project Guide</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="wrap" style="max-width:850px;padding-block:48px">
    <a href="index.html">Back to the collection</a>
    <p class="eyebrow" style="margin-top:32px">For students and teachers</p>
    <h1 style="font-size:3rem">Make This Portfolio Your Own</h1>
    <p>Choose one template and turn it into a website about you. Every portfolio is an editable HTML and CSS folder. No JavaScript, Visual Studio, account, or build tool is required.</p>
    <p><a class="button" href="ASSIGNMENT.md" download>Download the Full English Assignment</a></p>
    <h2>Choose your editor</h2>
    <h3>macOS TextEdit with no installation</h3>
    <ol>
      <li>Unzip your template and make a working copy in Finder.</li>
      <li>In TextEdit Settings, open Open and Save and enable displaying HTML files as HTML code instead of formatted text.</li>
      <li>Open index.html and style.css in TextEdit. Use Format and Make Plain Text when needed. Turn off Smart Quotes and Smart Dashes in Edit and Substitutions when creating code.</li>
      <li>Save with Command S. Keep the exact .html and .css extensions instead of .txt.</li>
      <li>Open index.html in Safari. Save your code, then refresh Safari with Command R.</li>
    </ol>
    <p><a href="https://support.apple.com/guide/textedit/work-with-html-documents-txted0b6cd61/mac">Apple TextEdit HTML guide</a></p>
    <h3>A browser editor with no desktop installation</h3>
    <p>Open <a href="https://vscode.dev/">vscode.dev</a> in Chrome or Edge and choose Open Folder. Select your unzipped working copy, edit the source, and save. Open the local index.html separately in a browser to preview it. Local folder support depends on your browser; use TextEdit if it is unavailable.</p>
    <p><a href="https://code.visualstudio.com/docs/remote/vscode-web">Official browser editor guide</a></p>
    <h3>Windows Notepad with no installation</h3>
    <p>Open the source files in Notepad, save with Control S, and refresh the browser with Control R. When creating a file, choose All files and UTF-8 so the filename does not gain a .txt extension.</p>
    <h2>Your eleven tasks</h2>
    <ol>${tasks.map(([title,body])=>`<li><h3>${title}</h3><p>${body}</p></li>`).join('\n')}</ol>
    <h2>Files you can edit</h2>
    <ul><li><strong>index.html:</strong> all visible content, navigation, projects, and contact links.</li><li><strong>style.css:</strong> colors, type, spacing, layout, and phone rules.</li><li><strong>assets:</strong> SVG illustrations, replacement images, favicon, and offline fonts.</li><li><strong>README.md and ASSIGNMENT.md:</strong> template notes and the full English assignment.</li></ul>
    <h2>Use the Figma references</h2>
    <p><a href="${figma}">Open the Figma design collection</a>. Each template has desktop and mobile reference frames. The source text is now English; the existing Figma file is an earlier visual reference and may use the original example names and language.</p>
    <h2>What to submit</h2>
    <ol><li>Your complete customized folder as a ZIP, including assets and licenses.</li><li>Your Figma link.</li><li>One desktop screenshot and one mobile screenshot.</li><li>An 80 to 120 word reflection explaining your choices, a problem you solved, and your next improvement.</li></ol>
    <h2>Assessment</h2>
    <table><thead><tr><th>Area</th><th>Points</th></tr></thead><tbody><tr><td>Personal introduction, biography, skills, and journey</td><td>25</td></tr><tr><td>Three complete personal projects</td><td>25</td></tr><tr><td>Personal colors, images, and visual choices</td><td>20</td></tr><tr><td>Working navigation and responsive layout</td><td>15</td></tr><tr><td>Updated Figma design</td><td>10</td></tr><tr><td>Reflection and complete submission</td><td>5</td></tr><tr><td><strong>Total</strong></td><td><strong>100</strong></td></tr></tbody></table>
    <p>Characters and projects in the templates are fictional classroom examples. The gallery uses original SVG illustrations that students can replace with their own images. Placeholder email links open an email app; there is no message backend.</p>
    <a class="button" href="downloads/5-portfolio-html-css.zip" download>Download All Templates</a>
  </main>
</body>
</html>`;
}
