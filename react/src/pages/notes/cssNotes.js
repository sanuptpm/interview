// Short notes for CSS. Shown by pages/ShortNotes.jsx; the format is explained in components/Note.jsx.
// The sub-topics are the same as on the interview page (checked by scripts/topics/notes_check.mjs).
export const sections = [
  {
    topic: 'Basics & the cascade',
    notes: [
      {
        title: 'Three ways to add CSS',
        trick: 'Inline = a note on one shirt. Internal = a rule for one room. External = a law for the whole house.',
        table: 'Way | Where | Use it for\nInline | style attribute on the element | One quick change; hard to reuse\nInternal | style tag in the page | A single page\nExternal | A .css file with link | Real projects: shared and cached',
        a: 'A rule has a selector and declarations: property and value.\nA reset removes all browser styles. normalize.css keeps useful ones and makes browsers look the same.',
      },
      {
        title: 'Cascade and specificity',
        trick: 'Think of money: id = 100, class = 10, tag = 1. But ten classes never become one id.',
        table: 'Selector | Score (id, class, type)\n#menu | 1,0,0\n.card, [type], :hover | 0,1,0\ndiv, ::before | 0,0,1\n* and :where() | 0,0,0',
        a: 'The browser decides in this order: importance, layer, specificity, then the last rule in the code.\nInline styles beat all normal selectors. !important beats normal rules, so avoid it.\nWith @layer, a later layer wins over an earlier one, even with lower specificity.',
        tip: 'Compare from left to right: one id beats any number of classes.',
      },
      {
        title: 'Inheritance keywords',
        trick: 'inherit = like my parent. initial = factory setting. unset = parent if possible, else factory. revert = back to the browser.',
        table: 'Keyword | Meaning\ninherit | Take the value of the parent\ninitial | The default value from the CSS specification\nunset | inherit if the property inherits, otherwise initial\nrevert | Go back to the browser style',
        a: 'Text properties inherit: color, font, line-height. Box properties do not: margin, padding, border.',
      },
    ],
  },
  {
    topic: 'Selectors',
    notes: [
      {
        title: 'Selectors to remember',
        trick: 'Space = all family inside. > = only my own child. + = the next brother. ~ = all younger brothers.',
        table: 'Selector | Selects\nA B | Every B inside A, at any depth\nA > B | Only direct children\nA + B | The next sibling\nA ~ B | All later siblings\n:nth-child(2n) | Every even child\n:not(.x) | Everything without x\n:has(img) | A parent that contains an img',
        a: 'An id is used once per page. A class can be used many times.\n:is() takes the highest specificity of its list. :where() always has zero.',
        tip: ':first-child must be the first of all children. :first-of-type is the first of its own tag.',
      },
      {
        title: 'id, class and attribute selectors',
        trick: 'id = passport number, only one person has it. Class = school class, many people are in it.',
        table: 'Selector | Example | Use it for\nType | p | Every element of this kind\nClass | .card | Styles you use many times\nId | #main | One element; better for links and JavaScript\nGroup | h1, h2 | The same style for several selectors\nAttribute | input[type="email"] | Elements with this attribute\nStarts or ends with | a[href^="https"], a[href$=".pdf"] | A part of the value',
        a: ':is(h1, h2) and :where(h1, h2) select the same elements. Only the specificity is different.',
      },
    ],
  },
  {
    topic: 'Pseudo-classes & elements',
    notes: [
      {
        title: 'Pseudo-class or pseudo-element?',
        trick: 'One colon = one state (:hover). Two colons = a part of the element (::before).',
        table: 'Kind | Selects | Examples\nPseudo-class (:) | A state of an element | :hover, :focus-visible, :checked\nPseudo-element (::) | A part of an element | ::before, ::after, ::placeholder',
        a: '::before and ::after need the content property, even if it is empty.\n:focus-visible shows the focus ring for keyboard users, not on every mouse click.',
      },
      {
        title: 'Small tricks with pseudo-classes',
        trick: 'hover = hand over it. active = pressing now. marker = the mark of the list. selection = what you selected.',
        table: 'Need | Use\nMouse is over it | :hover\nWhile it is pressed | :active\nColor of selected text | ::selection\nHint text in an input | ::placeholder\nBullet of a list item | ::marker\nAutomatic numbers | CSS counters: counter-reset, counter-increment, counter()\nToggle without JavaScript | A hidden checkbox and input:checked + .menu',
      },
    ],
  },
  {
    topic: 'Colors, units & text',
    notes: [
      {
        title: 'Units: px, em, rem, %, vh, vw',
        trick: 'rem: r = root (html). em = element. vw = view width. vh = view height. px never moves.',
        table: 'Unit | Relative to\npx | Nothing, it is fixed\nem | Font size of the element (for font-size: of the parent)\nrem | Font size of the html element\n% | Usually the parent\nvw and vh | 1% of the screen width and height\nch | Width of the character 0',
        a: 'Use rem for font sizes, so the page follows the user\'s browser setting.',
        tip: 'em adds up in nested elements. rem does not.',
      },
      {
        title: 'Long text with "..."',
        trick: '"No Hiding Dots" = Nowrap (white-space), Hidden (overflow), Dots (text-overflow: ellipsis).',
        lang: 'css',
        code: `.title {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}`,
        a: 'All three lines are needed, and the element needs a limited width.\ntext-wrap: balance makes the lines of a heading similar in length.',
      },
      {
        title: 'Colors, fonts and text',
        trick: 'font-display: swap = wear a simple shirt first, and swap it when the nice one arrives.',
        table: 'Need | Use\nHex color | #ff0000; two more digits for transparency\nrgb and hsl | rgb(255 0 0 / 50%), hsl(0 100% 50%)\nText style | font-size, font-weight, line-height, letter-spacing, text-align, text-transform\nWeb font | @font-face or a link; font-display: swap shows the text at once\nFallback fonts | font-family: Inter, Arial, sans-serif\nex unit | Height of the letter x\nBetter line ends in long text | text-wrap: pretty',
        a: 'hsl is easy to change: color, strength, lightness.',
      },
    ],
  },
  {
    topic: 'Lists & tables',
    notes: [
      {
        title: 'Style lists and tables',
        trick: 'collapse = two borders fall together into one. separate = each cell keeps its own.',
        lang: 'css',
        code: `ul { list-style: none; padding: 0; }        /* no bullets */
table { border-collapse: collapse; }        /* one line between cells */
tr:nth-child(even) { background: #f5f5f5; } /* zebra rows */`,
        a: 'list-style sets the kind, position and image of the bullet.\nborder-collapse: separate keeps a border for each cell.',
      },
    ],
  },
  {
    topic: 'Variables & functions',
    notes: [
      {
        title: 'Variables, calc, min, max and clamp',
        trick: 'clamp = a clamp holds it between two ends: clamp(smallest, wanted, largest).',
        lang: 'css',
        code: `:root { --gap: 16px; }
.box {
  padding: var(--gap);
  width: calc(100% - 2 * var(--gap));
  font-size: clamp(1rem, 2.5vw, 2rem); /* min, ideal, max */
}`,
        a: 'CSS variables work in the browser, inherit, and can change with JavaScript or a media query.\nmin() takes the smaller value and max() the larger one. currentColor is the text color of the element.',
      },
      {
        title: ':root, currentColor and fluid text',
        trick: ':root = the root of the tree: water there reaches every leaf. currentColor = the color I wear now.',
        a: ':root is the html element with a higher specificity (a class is stronger than a tag). Put global variables there.\nvar(--color, blue) uses blue when the variable does not exist.\ncurrentColor lets borders and icons follow the text color.\nFluid text: clamp() lets the font grow with the screen, with a smallest and a largest size. Add a rem part, so zoom still works.',
      },
    ],
  },
  {
    topic: 'Box model & sizing',
    notes: [
      {
        title: 'Box model and box-sizing',
        trick: 'A gift box: content = gift, padding = soft paper, border = the box, margin = space to the next box.\nborder-box = the width is measured at the box, not at the gift.',
        lang: 'css',
        code: `*, *::before, *::after { box-sizing: border-box; }`,
        a: 'From inside to outside: content, padding, border, margin.\nPadding is inside the border and shows the background. Margin is outside and is always transparent.\nWith content-box (default), width is only the content. With border-box, width includes padding and border.\nAn outline does not take space. A border does.',
        tip: 'width 200px + padding 20px + border 5px: content-box is 250px wide, border-box stays 200px.',
      },
      {
        title: 'Margin collapsing',
        trick: 'Two people want space between them: the bigger wish wins, they do not add up.',
        a: 'Vertical margins of two blocks join, and the larger one wins. 20px and 30px give 30px, not 50px.\nIt happens between siblings, and between a parent and its first or last child.\nIt does not happen in flexbox or grid, or for left and right margins.',
      },
      {
        title: 'Shorthands, limits and logical properties',
        trick: 'Four values go like a clock: top, right, bottom, left. "TRouBLe" = Top, Right, Bottom, Left.',
        table: 'Code | Meaning\nmargin: 10px | All sides\nmargin: 10px 20px | Top and bottom, then left and right\nmargin: 1px 2px 3px 4px | Top, right, bottom, left (like a clock)\nborder: 1px solid red | Width, style, color\nmax-width: 600px | Never wider, but can be smaller\nmin-width: 200px | Never smaller\naspect-ratio: 16 / 9 | Keeps the shape\nmargin-inline | Start and end, also right for right-to-left text\npadding-block | Top and bottom',
      },
    ],
  },
  {
    topic: 'Display & overflow',
    notes: [
      {
        title: 'block, inline and inline-block',
        trick: 'block = a bus, takes the whole road. inline = a word in a sentence. inline-block = a word with its own size.',
        table: 'Value | New line? | Width and height work?\nblock | Yes | Yes\ninline | No | No\ninline-block | No | Yes',
        a: 'display: contents removes the box itself but keeps its children.',
      },
      {
        title: 'Ways to hide an element',
        trick: 'display: none = left the room. visibility: hidden = invisible, but the chair is taken. opacity: 0 = a ghost you can still click.',
        table: 'Way | Takes space? | Clickable? | Screen reader?\ndisplay: none | No | No | No\nvisibility: hidden | Yes | No | No\nopacity: 0 | Yes | Yes | Yes',
        a: 'Use a visually-hidden class when only screen readers should get the text.\nopacity makes the whole element transparent. rgba() changes only one color.',
      },
      {
        title: 'Overflow and floats',
        trick: 'hidden = scissors. scroll = always bars. auto = bars only when needed. visible = it spills over.',
        table: 'overflow | Result\nvisible | Content goes outside (default)\nhidden | Content is cut\nscroll | Scrollbars are always there\nauto | Scrollbars only when needed',
        a: 'A parent with only floated children has no height. Fix it with display: flow-root.\nToday floats are for text around an image. Use flexbox or grid for layout.',
      },
      {
        title: 'Cursor, pointer and scrolling',
        trick: 'pointer-events: none = glass, the click goes through. scroll-snap = a slider that clicks into place.',
        table: 'Property | Job\ncursor: pointer | Shows a hand\npointer-events: none | Clicks go through the element\nscroll-behavior: smooth | Links in the page scroll slowly\nscroll-snap-type | Scrolling stops at each item, as in a slider\noverscroll-behavior: contain | The page behind a modal does not scroll\nclear: both | Starts below the floated elements',
        a: 'Old fix for floats is the clearfix (::after with clear: both). display: flow-root is easier.',
      },
    ],
  },
  {
    topic: 'Positioning & centering',
    notes: [
      {
        title: 'position values',
        trick: 'relative = moves from its own place. absolute = looks for a positioned parent. fixed = glued to the screen. sticky = walks, then sticks.',
        table: 'Value | Placed relative to | Keeps its space?\nstatic | Normal flow (default) | Yes\nrelative | Its own normal place | Yes\nabsolute | Nearest positioned parent | No\nfixed | The screen | No\nsticky | Normal, then sticks while scrolling | Yes',
        a: 'Sticky needs top or another side, and it stops at the end of its parent.',
        tip: 'Sticky not working? Look for a parent with overflow: hidden, or a missing top value.',
      },
      {
        title: 'z-index and stacking context',
        trick: 'A stacking context is a floor of a building: a tall person on floor 1 is still below everyone on floor 2.',
        a: 'z-index works on positioned elements and on flex and grid items.\nA stacking context is a closed group: a child can never go above something outside its group.\nopacity below 1, transform, filter and position with z-index create one.\nisolation: isolate creates one on purpose, without side effects.',
      },
      {
        title: 'How to center a div',
        trick: '"Place it in the center": display: grid and place-items: center. Two lines and done.',
        lang: 'css',
        code: `.parent { display: grid; place-items: center; }

/* or */
.parent { display: flex; justify-content: center; align-items: center; }

/* or */
.child { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); }`,
        a: 'For horizontal only: give a width and use margin-inline: auto.\nFor vertical centering, the parent needs a height.',
      },
      {
        title: 'Fixed header',
        trick: 'fixed = flies over the page, so leave space under it. sticky = has its own seat, so nothing is covered.',
        a: 'A fixed header covers the content, because it takes no space.\nGive the body a padding-top as high as the header, or use position: sticky with top: 0.\nFor links to a part of the page, add scroll-margin-top to that part.',
      },
    ],
  },
  {
    topic: 'Flexbox',
    notes: [
      {
        title: 'Flexbox properties',
        trick: 'Justify = the main road. Align = across the road.',
        table: 'Property | Job\nflex-direction | Row or column (the main axis)\njustify-content | Space along the main axis\nalign-items | Position across the main axis\nalign-content | Space between lines, only with wrap\nflex-wrap | Lets items go to the next line\ngap | Space between items\nalign-self | Changes one item',
        a: 'flex: 1 means grow 1, shrink 1, basis 0, so items share the space equally.',
        tip: 'With flex-direction: column, justify-content works vertically.',
      },
      {
        title: 'flex: grow, shrink, basis and order',
        trick: '"Grow, Shrink, Basis" = the order in flex: 1 1 200px. Grow = get more, shrink = give up, basis = start size.',
        table: 'Property | Meaning\nflex-grow | How much free space it takes (default 0)\nflex-shrink | How much it can get smaller (default 1)\nflex-basis | Size before growing or shrinking\norder | Changes only what you see, not the order for screen readers',
        lang: 'css',
        code: `/* footer at the bottom */
body { min-height: 100vh; display: flex; flex-direction: column; }
main { flex: 1; }`,
        a: 'Equal-height columns: flex items stretch by default, so you do nothing.',
      },
    ],
  },
  {
    topic: 'Grid',
    notes: [
      {
        title: 'Flexbox or grid?',
        trick: 'Flexbox = a line of people. Grid = a chess board.',
        table: 'Point | Flexbox | Grid\nDirection | One: a row or a column | Two: rows and columns\nSizes come from | The content | The layout you define\nGood for | Menus, button rows | Page layouts, card galleries',
        a: 'They work well together: grid for the page, flexbox inside the parts.',
      },
      {
        title: 'Grid properties',
        trick: 'fr = fraction, a slice of the cake. auto-fit = fit the row fully. auto-fill = fill with empty seats too.',
        lang: 'css',
        code: `.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}
.wide { grid-column: span 2; }`,
        a: 'fr is a share of the free space. minmax() gives the smallest and largest size.\nauto-fit stretches the cards to fill the row. auto-fill keeps empty columns.\nThis example is responsive without a media query.',
      },
      {
        title: 'Areas, span and the holy grail layout',
        trick: 'Lines are fences, columns are the gardens between them: 1 / 3 = from fence 1 to fence 3 = two gardens.',
        lang: 'css',
        code: `.page {
  display: grid;
  min-height: 100vh;
  grid-template-columns: 200px 1fr 200px;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "head head head"
    "menu main side"
    "foot foot foot";
}
header { grid-area: head; }`,
        a: 'grid-column: 1 / 3 goes from line 1 to line 3. span 2 takes two columns.\nplace-items places each item in its cell. place-content places the whole grid in the container.',
      },
    ],
  },
  {
    topic: 'Backgrounds & shapes',
    notes: [
      {
        title: 'cover or contain?',
        trick: 'cover = a blanket covers the whole bed and hangs over. contain = a container holds everything inside.',
        table: 'Value | Result\ncover | Fills the box; parts can be cut\ncontain | Shows the whole image; empty space is possible',
        a: 'background-size is for background images. object-fit does the same for img and video.\nCircle: same width and height with border-radius: 50%.\nbox-shadow follows the box. filter: drop-shadow() follows the visible shape of an image.',
      },
      {
        title: 'Gradients, shadows, filters and shapes',
        trick: 'linear = along a line. radial = like the radius of a circle.',
        table: 'Need | Use\nDo not repeat the image | background-repeat: no-repeat\nPlace the image | background-position: center\nImage stays when you scroll | background-attachment: fixed\nColor change in a line | linear-gradient(to right, red, blue)\nColor change from the middle | radial-gradient(red, blue)\nSeveral backgrounds | Separate them with commas; the first is on top\nShadow of text | text-shadow\nBlur or gray | filter: blur(4px), grayscale(1)',
        lang: 'css',
        code: `.triangle {
  width: 100px; height: 100px; background: red;
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
}`,
        a: 'The old triangle uses width 0, height 0 and thick borders, two of them transparent.',
      },
    ],
  },
  {
    topic: 'Transforms & animation',
    notes: [
      {
        title: 'Transition or animation?',
        trick: 'Transition = A to B, needs a push. Animation = a film with many scenes, plays alone.',
        table: 'Point | Transition | Animation\nSteps | Start and end | Many, with @keyframes\nStarts | When a value changes, such as hover | By itself\nRepeats | No | Yes',
        a: 'Animate transform and opacity, because they do not need a new layout.\nUse will-change only when needed. Respect prefers-reduced-motion.',
      },
      {
        title: 'Write a transform, transition and animation',
        trick: 'translate moves, rotate turns, scale sizes, skew leans. forwards = stay at the last picture.',
        table: 'Property | Meaning\nanimation-iteration-count | How many times; infinite never stops\nanimation-direction | alternate goes forward and back\nanimation-fill-mode | forwards keeps the last style',
        lang: 'css',
        code: `.box { transition: transform 0.3s ease 0.1s; }   /* what, duration, timing, delay */
.box:hover { transform: rotate(10deg) scale(1.1); }

@keyframes move { from { opacity: 0; } to { opacity: 1; } }
.item { animation: move 1s ease-in-out infinite alternate; }`,
        a: 'Functions: translate, rotate, scale, skew. transform-origin is the point it turns around.',
      },
    ],
  },
  {
    topic: 'Responsive design',
    notes: [
      {
        title: 'Responsive design',
        trick: 'Media query asks the screen. Container query asks the parent. Mobile first goes with min-width: small screen first, then the minimum width grows.',
        lang: 'css',
        code: `.list { display: block; }               /* mobile first */
@media (min-width: 768px) {
  .list { display: grid; }
}`,
        a: 'Mobile first: write the small screen first and add min-width queries.\nA media query looks at the screen. A container query looks at the parent\'s size.\nsrcset and sizes let the browser choose an image size. picture can change the image or format.\nFor dark mode, use prefers-color-scheme and change your CSS variables.',
      },
    ],
  },
  {
    topic: 'Accessibility',
    notes: [
      {
        title: 'Readable for everyone',
        trick: 'Contrast: 4.5 for normal text, 3 for large text. Big text is easier to read, so it needs less.',
        table: 'Rule | Value\nNormal text contrast | At least 4.5 : 1\nLarge text contrast | At least 3 : 1\nFocus | Never remove the outline without another style\nColor | Do not use color alone to show an error',
        lang: 'css',
        code: `.sr-only {
  position: absolute; width: 1px; height: 1px;
  overflow: hidden; clip-path: inset(50%); white-space: nowrap;
}`,
        a: 'This hides text from the eyes but keeps it for screen readers. display: none hides it from both.',
      },
    ],
  },
  {
    topic: 'Architecture & performance',
    notes: [
      {
        title: 'Ways to organise CSS',
        trick: 'BEM = names. Tailwind = small classes. Modules = local. CSS-in-JS = inside JavaScript.',
        table: 'Way | Idea\nBEM | Names such as card__title--big\nUtility-first (Tailwind) | Small classes in the HTML\nCSS Modules | Class names are local to a component\nCSS-in-JS | Styles written in JavaScript',
        a: 'CSS now has nesting and variables, so SASS is needed less often.',
      },
      {
        title: 'Reflow and repaint',
        trick: 'Reflow = move the furniture. Repaint = paint the wall. Composite = slide a picture. Moving furniture is the slowest.',
        table: 'Word | Meaning | Example\nReflow (layout) | The browser calculates sizes and places again | width, margin, font-size\nRepaint | It draws pixels again | color, background\nComposite | It only moves ready layers | transform, opacity',
        a: 'Layout thrashing: reading sizes and writing styles again and again in a loop. Read first, then write.\nUse link, not @import, because @import loads one file after another.\nCritical CSS is the style for the first screen, put directly in the page.',
      },
      {
        title: 'BEM, print and CSS-in-JS',
        trick: 'Two underscores = a part (__), two dashes = a kind (--). "Part below, kind beside."',
        a: 'BEM: block__element--modifier, for example card__button--active. Names are long but never conflict.\nCSS-in-JS can use props but adds work in the browser. CSS Modules have no cost at run time.\n@media print: hide menus, use black text, and break-inside: avoid to keep a card on one page.',
      },
    ],
  },
]
