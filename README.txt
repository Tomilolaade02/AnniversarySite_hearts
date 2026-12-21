HAPPY 2ND ANNIVERSARY - website for 22 December

1. Unzip this folder.
2. Open it in VS Code (File > Open Folder).
3. Install the "Live Server" extension, then right-click index.html and choose "Open with Live Server".
4. The page stays locked until midnight on 22 December 2026 (phone or computer clock).
   To see the unlocked page now, add #preview to the end of the address, for example:
   http://127.0.0.1:5500/index.html#preview
5. To change the unlock date, find this line in script.js and edit it (month 11 = December):
   var target=new Date(2026,11,22,0,0,0).getTime();
6. Change the letter and timeline in index.html, and the unlock date and quiz in script.js. Photos are in the assets folder.

To get a link you can send: drag this whole unzipped folder onto Netlify Drop (search "Netlify Drop").

FILES
- index.html : the page content (words, photos, sections)
- style.css  : colours, layout and responsive design (works on phones, tablets and computers)
- script.js  : countdown and unlock date, "Open your surprise" button, and the quiz (edit the Q list to change questions)

TOP MENU
The bar at the top has About us, Our memories and Our journey. Each one scrolls to the section with the same id in index.html (about, memories, journey).
To add another menu item: add a <section id="newname"> in index.html, a link <a href="#newname">Label</a> inside <nav class="nav">, and add "newname" to the list near the end of script.js.

FLOATING HEARTS AND STYLE
- Hearts: see "Floating hearts" at the bottom of script.js. Change EMOJI to use other emoji, EVERY_MS to make more or fewer hearts, MAX_ON_SCREEN for the most at once.
- Heart look and speed: ".heart" and "@keyframes floatUp" at the bottom of style.css.
- Fade-in, hover lift and heartbeat button: inside the prefers-reduced-motion block at the bottom of style.css. People who turn off animations on their phone will not see these.
