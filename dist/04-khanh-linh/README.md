# Khanh Linh — Editorial · Sky Blue and Orange

An independent HTML and CSS portfolio. Open **index.html** in your browser. No installation is needed.

## Files
- index.html: content, semantic HTML, projects, and contact links.
- style.css: color variables, base styles, responsive layouts, and template details. Comments are in English.
- assets/: original SVG illustrations and offline fonts. Inline SVG is editable in the HTML; separate SVG files are also provided.

## Quick customization
1. Replace Khanh Linh, the introduction, and the project content in index.html.
2. Change --color, --bg, and --accent near the top of style.css.
3. Replace the artwork block in .hero-art or .project-art with an img element. Set its src and alt, and keep your images in assets/.
4. Replace khanhlinh@example.com. example.com is a placeholder. A mailto link opens an email app; the website does not send messages.
5. Test a wide screen and a 390px phone layout. Check Tab navigation, links, buttons, and expandable project details.

## Practice tasks
- Level 1: change the personal information and main colors.
- Level 2: add a fourth project and another skill.
- Level 3: adjust the phone layout in @media (max-width: 600px).

## Figma
https://www.figma.com/design/drbmiIkNChFV6Su5QRFrvJ
Use the frame links below. Navigation, Hero, Projects, About, Journey, and Contact correspond to the HTML sections. Figma is a visual reference; HTML includes additional expandable project details.

The characters and projects are fictional classroom examples. Landscape SVG illustrations are placeholders that students can replace with their own photos.

## Figma frame links
- Desktop: https://www.figma.com/design/drbmiIkNChFV6Su5QRFrvJ?node-id=7-663
- Mobile: https://www.figma.com/design/drbmiIkNChFV6Su5QRFrvJ?node-id=7-804

The existing Figma file is an earlier visual reference. Its original names and language may differ from the English source.

## Your complete assignment
Read [ASSIGNMENT.md](ASSIGNMENT.md) for all eleven tasks, examples, submission requirements, and the assessment rubric.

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
