const EXCEPTIONS = {
  script: {
    'B': 'ℬ', 'E': 'ℰ', 'F': 'ℱ', 'H': 'ℋ', 'I': 'ℐ', 'L': 'ℒ', 'M': 'ℳ', 'R': 'ℛ',
    'e': 'ℯ', 'g': 'ℊ', 'o': 'ℴ'
  },
  fraktur: {
    'C': 'ℭ', 'H': 'ℌ', 'I': 'ℑ', 'R': 'ℜ', 'Z': 'ℨ'
  },
  doubleStruck: {
    'C': 'ℂ', 'H': 'ℍ', 'N': 'ℕ', 'P': 'ℙ', 'Q': 'ℚ', 'R': 'ℝ', 'Z': 'ℤ'
  }
};

const makeConverter = (offsetUpper, offsetLower, offsetNumber = null, exceptionKey = null) => {
  const exceptions = exceptionKey ? EXCEPTIONS[exceptionKey] : {};
  return (text) => {
    return Array.from(text).map(char => {
      if (exceptions[char]) return exceptions[char];
      const code = char.codePointAt(0);
      if (code >= 65 && code <= 90) { // A-Z
        return offsetUpper !== null ? String.fromCodePoint(code - 65 + offsetUpper) : char;
      }
      if (code >= 97 && code <= 122) { // a-z
        return offsetLower !== null ? String.fromCodePoint(code - 97 + offsetLower) : char;
      }
      if (code >= 48 && code <= 57) { // 0-9
        return offsetNumber !== null ? String.fromCodePoint(code - 48 + offsetNumber) : char;
      }
      return char;
    }).join('');
  };
};

const SMALL_CAPS_MAP = {
  'A': 'ᴀ', 'B': 'ʙ', 'C': 'ᴄ', 'D': 'ᴅ', 'E': 'ᴇ', 'F': 'ꜰ', 'G': 'ɢ', 'H': 'ʜ', 'I': 'ɪ', 'J': 'ᴊ', 'K': 'ᴋ', 'L': 'ʟ', 'M': 'ᴍ', 'N': 'ɴ', 'O': 'ᴏ', 'P': 'ᴘ', 'Q': 'ǫ', 'R': 'ʀ', 'S': 'ꜱ', 'T': 'ᴛ', 'U': 'ᴜ', 'V': 'ᴠ', 'W': 'ᴡ', 'X': 'x', 'Y': 'ʏ', 'Z': 'ᴢ',
  'a': 'ᴀ', 'b': 'ʙ', 'c': 'ᴄ', 'd': 'ᴅ', 'e': 'ᴇ', 'f': 'ꜰ', 'g': 'ɢ', 'h': 'ʜ', 'i': 'ɪ', 'j': 'ᴊ', 'k': 'ᴋ', 'l': 'ʟ', 'm': 'ᴍ', 'n': 'ɴ', 'o': 'ᴏ', 'p': 'ᴘ', 'q': 'ǫ', 'r': 'ʀ', 's': 'ꜱ', 't': 'ᴛ', 'u': 'ᴜ', 'v': 'ᴠ', 'w': 'ᴡ', 'x': 'x', 'y': 'ʏ', 'z': 'ᴢ'
};

// Cleans/Normalizes stylized fonts back to plain ASCII, leaving underlines/strikethroughs intact
export const cleanFonts = (text) => {
  if (!text) return '';
  
  const reverseExceptions = {
    'ℬ': 'B', 'ℰ': 'E', 'ℱ': 'F', 'ℋ': 'H', 'ℐ': 'I', 'ℒ': 'L', 'ℳ': 'M', 'ℛ': 'R',
    'ℯ': 'e', 'ℊ': 'g', 'o': 'o', 'ℴ': 'o',
    'ℭ': 'C', 'ℌ': 'H', 'ℑ': 'I', 'ℜ': 'R', 'ℨ': 'Z',
    'ℂ': 'C', 'ℍ': 'H', 'ℕ': 'N', 'ℙ': 'P', 'ℚ': 'Q', 'ℝ': 'R', 'ℤ': 'Z',
    'ᴀ': 'a', 'ʙ': 'b', 'ᴄ': 'c', 'ᴅ': 'd', 'ᴇ': 'e', 'ꜰ': 'f', 'ɢ': 'g', 'ʜ': 'h', 'ɪ': 'i', 'ᴊ': 'j', 'ᴋ': 'k', 'ʟ': 'l', 'ᴍ': 'm', 'ɴ': 'n', 'ᴏ': 'o', 'ᴘ': 'p', 'ǫ': 'q', 'ʀ': 'r', 'ꜱ': 's', 'ᴛ': 't', 'u': 'u', 'ᴜ': 'u', 'ᴠ': 'v', 'ᴡ': 'w', 'ʏ': 'y', 'ᴢ': 'z'
  };

  return Array.from(text).map(char => {
    if (reverseExceptions[char]) return reverseExceptions[char];
    
    const code = char.codePointAt(0);

    // Bold Sans-serif
    if (code >= 120276 && code <= 120301) return String.fromCharCode(65 + code - 120276);
    if (code >= 120302 && code <= 120327) return String.fromCharCode(97 + code - 120302);
    if (code >= 120812 && code <= 120821) return String.fromCharCode(48 + code - 120812);

    // Italic Sans-serif
    if (code >= 120328 && code <= 120353) return String.fromCharCode(65 + code - 120328);
    if (code >= 120354 && code <= 120379) return String.fromCharCode(97 + code - 120354);

    // Bold Italic Sans-serif
    if (code >= 120380 && code <= 120405) return String.fromCharCode(65 + code - 120380);
    if (code >= 120406 && code <= 120431) return String.fromCharCode(97 + code - 120406);

    // Monospace
    if (code >= 120432 && code <= 120457) return String.fromCharCode(65 + code - 120432);
    if (code >= 120458 && code <= 120483) return String.fromCharCode(97 + code - 120458);
    if (code >= 120822 && code <= 120831) return String.fromCharCode(48 + code - 120822);

    // Script
    if (code >= 119964 && code <= 119989) return String.fromCharCode(65 + code - 119964);
    if (code >= 119990 && code <= 120015) return String.fromCharCode(97 + code - 119990);

    // Fraktur
    if (code >= 120068 && code <= 120093) return String.fromCharCode(65 + code - 120068);
    if (code >= 120094 && code <= 120119) return String.fromCharCode(97 + code - 120094);

    // Double Struck
    if (code >= 120120 && code <= 120145) return String.fromCharCode(65 + code - 120120);
    if (code >= 120146 && code <= 120171) return String.fromCharCode(97 + code - 120146);
    if (code >= 120792 && code <= 120801) return String.fromCharCode(48 + code - 120792);

    // Circled
    if (code >= 9398 && code <= 9423) return String.fromCharCode(65 + code - 9398);
    if (code >= 9424 && code <= 9449) return String.fromCharCode(97 + code - 9424);
    if (code >= 9312 && code <= 9320) return String.fromCharCode(49 + code - 9312);
    if (char === '⓪') return '0';

    // Circled Inverted
    if (code >= 127312 && code <= 127337) return String.fromCharCode(65 + code - 127312);
    if (code >= 10102 && code <= 10110) return String.fromCharCode(49 + code - 10102);
    if (char === '⓿') return '0';

    // Squared
    if (code >= 127280 && code <= 127305) return String.fromCharCode(65 + code - 127280);

    return char;
  }).join('');
};

export const toggleUnderline = (text) => {
  if (!text) return '';

  const splitGraphemes = (str) => {
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
      return Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(str), s => s.segment);
    }
    return Array.from(str);
  };

  const graphemes = splitGraphemes(text);
  const hasUnderline = graphemes.some(g => g.includes('\u0332'));

  if (hasUnderline) {
    return graphemes.map(g => g.replace(/\u0332/g, '')).join('');
  } else {
    return graphemes.map(g => g.includes('\u0332') ? g : (g + '\u0332')).join('');
  }
};

export const toggleStrikethrough = (text) => {
  if (!text) return '';

  const splitGraphemes = (str) => {
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
      return Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(str), s => s.segment);
    }
    return Array.from(str);
  };

  const graphemes = splitGraphemes(text);
  const hasStrikethrough = graphemes.some(g => g.includes('\u0336'));

  if (hasStrikethrough) {
    return graphemes.map(g => g.replace(/\u0336/g, '')).join('');
  } else {
    return graphemes.map(g => g.includes('\u0336') ? g : (g + '\u0336')).join('');
  }
};

export const toggleInlineCode = (text) => {
  if (!text) return '';

  // If already wrapped in inline backticks, remove them
  try {
    if (/^`[^`\n]*`$/s.test(text)) {
      return text.replace(/^`(.*)`$/s, '$1');
    }
  } catch (e) {
    // Fall back if JS engine doesn't support s flag in regex
    if (/^`[^`\n]*`$/.test(text)) {
      return text.replace(/^`(.*)`$/, '$1');
    }
  }

  // Use triple backticks for multi-line selections
  if (text.includes('\n')) {
    if (/^```[\s\S]*```$/.test(text)) {
      return text.replace(/^```([\s\S]*)```$/s, '$1');
    }
    return '```\n' + text + '\n```';
  }

  return '`' + text + '`';
};

export const clearFormatting = (text) => {
  if (!text) return '';
  return cleanFonts(text).replace(/[\u0332\u0336]/g, '');
};

export const formatters = {
  bold: makeConverter(120276, 120302, 120812), // Bold Sans-serif
  italic: makeConverter(120328, 120354), // Italic Sans-serif
  boldItalic: makeConverter(120380, 120406), // Bold Italic Sans-serif
  monospace: makeConverter(120432, 120458, 120822), // Monospace
  script: makeConverter(119964, 119990, null, 'script'), // Script
  fraktur: makeConverter(120068, 120094, null, 'fraktur'), // Fraktur / Gothic
  doubleStruck: makeConverter(120120, 120146, 120792, 'doubleStruck'), // Double Struck / Blackboard Bold
  smallCaps: (text) => Array.from(text).map(c => SMALL_CAPS_MAP[c] || c).join(''),
  
  circled: (text) => {
    return Array.from(text).map(char => {
      const code = char.codePointAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(code - 65 + 9398);
      if (code >= 97 && code <= 122) return String.fromCodePoint(code - 97 + 9424);
      if (code === 48) return '⓪';
      if (code >= 49 && code <= 57) return String.fromCodePoint(code - 49 + 9312);
      return char;
    }).join('');
  },
  
  circledInverted: (text) => {
    return Array.from(text).map(char => {
      const code = char.codePointAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(code - 65 + 127312);
      if (code >= 97 && code <= 122) return String.fromCodePoint(code - 97 + 127312);
      if (code === 48) return '⓿';
      if (code >= 49 && code <= 57) return String.fromCodePoint(code - 49 + 10102);
      return char;
    }).join('');
  },
  
  squared: (text) => {
    return Array.from(text).map(char => {
      const code = char.codePointAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(code - 65 + 127280);
      if (code >= 97 && code <= 122) return String.fromCodePoint(code - 97 + 127280);
      return char;
    }).join('');
  }
};

export const EMOJI_CATEGORIES = [
  {
    name: 'Separators & Dividers',
    items: [
      { char: '│', name: 'vertical line light divider border' },
      { char: '║', name: 'double vertical line border divider' },
      { char: '︱', name: 'vertical dash line' },
      { char: '―', name: 'horizontal line long dash' },
      { char: '~', name: 'tilde wave' },
      { char: '|', name: 'pipe line vertical' },
      { char: '•', name: 'bullet point dot' },
      { char: '▪', name: 'black small square bullet' },
      { char: '▫', name: 'white small square bullet' },
      { char: '◆', name: 'black diamond separator bullet' },
      { char: '──────────────', name: 'solid horizontal divider line' },
      { char: '══════════════', name: 'double horizontal divider line' },
      { char: '━━━━━━━━━━━━━━', name: 'heavy horizontal divider line' },
      { char: '┈┈┈┈┈┈┈┈┈┈┈┈┈┈', name: 'dashed horizontal divider line' },
      { char: '••••••••••••••', name: 'bullet horizontal divider line' },
      { char: '〰〰〰〰〰〰〰〰〰〰〰〰', name: 'wavy horizontal divider line' }
    ]
  },
  {
    name: 'Arrows & Pointers',
    items: [
      { char: '➔', name: 'arrow right black heavy' },
      { char: '➜', name: 'arrow right bold heavy' },
      { char: '➝', name: 'arrow right thin long' },
      { char: '➞', name: 'arrow right thick long' },
      { char: '➡', name: 'arrow right thick block' },
      { char: '➢', name: 'arrow right arrowhead bold' },
      { char: '➣', name: 'arrow right arrowhead thin' },
      { char: '➤', name: 'arrow right arrowhead curved' },
      { char: '➙', name: 'arrow right thick curved' },
      { char: '►', name: 'arrow pointer right play' },
      { char: '◄', name: 'arrow pointer left play' },
      { char: '»', name: 'double right angle bracket guillemet' },
      { char: '›', name: 'single right angle bracket' },
      { char: '↓', name: 'arrow down pointer' },
      { char: '↑', name: 'arrow up pointer' },
      { char: '→', name: 'arrow right basic' },
      { char: '←', name: 'arrow left basic' },
      { char: '↔', name: 'arrow double left right' },
      { char: '↕', name: 'arrow double up down' },
      { char: '↗', name: 'arrow up right diagonal' },
      { char: '↘', name: 'arrow down right diagonal' },
      { char: '↙', name: 'arrow down left diagonal' },
      { char: '↖', name: 'arrow up left diagonal' }
    ]
  },
  {
    name: 'Checkmarks & Squares',
    items: [
      { char: '✓', name: 'checkmark check tick light' },
      { char: '✔', name: 'checkmark check tick heavy' },
      { char: '☑', name: 'ballot box check tick square' },
      { char: '☐', name: 'ballot box empty square' },
      { char: '☒', name: 'ballot box cross x square' },
      { char: '■', name: 'black large square' },
      { char: '□', name: 'white large square' },
      { char: '▢', name: 'white square rounded corners' },
      { char: '▣', name: 'square within square' },
      { char: '▤', name: 'square horizontal fill' },
      { char: '▥', name: 'square vertical fill' },
      { char: '▦', name: 'square grid fill' },
      { char: '▧', name: 'square diagonal fill right' },
      { char: '▨', name: 'square diagonal fill left' },
      { char: '▪', name: 'black small square' },
      { char: '▫', name: 'white small square' }
    ]
  },
  {
    name: 'Stars & Sparkles',
    items: [
      { char: '★', name: 'star black solid' },
      { char: '☆', name: 'star white empty outline' },
      { char: '✦', name: 'black four point star sparkle' },
      { char: '✧', name: 'white four point star sparkle outline' },
      { char: '✯', name: 'pinwheel star five point' },
      { char: '✰', name: 'shadowed white star outline' },
      { char: '✪', name: 'circled white star solid' },
      { char: '✩', name: 'star white outline slim' },
      { char: '✬', name: 'star white middle black' },
      { char: '✭', name: 'star black heavy' },
      { char: '✮', name: 'star black heavy outline' },
      { char: '🌟', name: 'star glowing sparkle gold yellow' },
      { char: '✨', name: 'sparkles gold glow magic' },
      { char: '⭐', name: 'star gold yellow solid' },
      { char: '💫', name: 'dizzy star loop glow' }
    ]
  },
  {
    name: 'Business & Tech',
    items: [
      { char: '🎯', name: 'bullseye target goal hit direct' },
      { char: '💡', name: 'light bulb idea creative brain power' },
      { char: '📈', name: 'chart increasing trend growth success' },
      { char: '🧠', name: 'brain mind intelligence smart learn' },
      { char: '🚀', name: 'rocket launch startup growth fly fast' },
      { char: '⚙', name: 'gear cog setting system operation tool' },
      { char: '💻', name: 'laptop computer code tech program dev' },
      { char: '🤝', name: 'handshake deal partner business agree' },
      { char: '💼', name: 'briefcase business job work portfolio' },
      { char: '☎', name: 'telephone phone call contact' },
      { char: '✉', name: 'envelope letter mail message email' },
      { char: '🏢', name: 'office building company business workspace' },
      { char: '🔥', name: 'fire hot trend popular viral energy' },
      { char: '📌', name: 'pushpin thumbtack mark location note' },
      { char: '📊', name: 'bar chart data statistics report' },
      { char: '📉', name: 'chart decreasing loss down drop' },
      { char: '🔋', name: 'battery charge power energy' },
      { char: '📢', name: 'megaphone broadcast announce voice louder' }
    ]
  },
  {
    name: 'Smileys & Expressions',
    items: [
      { char: '😀', name: 'grinning face happy smile' },
      { char: '😃', name: 'grinning face big eyes open mouth' },
      { char: '😄', name: 'grinning face smiling eyes happy' },
      { char: '😁', name: 'beaming face smiling eyes teeth grin' },
      { char: '😆', name: 'grinning squinting face laughing' },
      { char: '😅', name: 'grinning face sweat laugh relief' },
      { char: '😂', name: 'face tears of joy laughing crying' },
      { char: '🤣', name: 'rolling on the floor laughing rofl' },
      { char: '😊', name: 'smiling face smiling eyes blush warm' },
      { char: '😇', name: 'smiling face halo angel innocent' },
      { char: '🙂', name: 'slightly smiling face' },
      { char: '🙃', name: 'upside down face silly' },
      { char: '😉', name: 'winking face wink blink' },
      { char: '😌', name: 'relieved face calm peace' },
      { char: '😍', name: 'smiling face heart eyes love crush' },
      { char: '🥰', name: 'smiling face hearts warm love hug' },
      { char: '😘', name: 'face blowing kiss love heart' },
      { char: '😋', name: 'face savoring food delicious tongue' },
      { char: '😛', name: 'face tongue out play' },
      { char: '😜', name: 'winking face tongue out silly' },
      { char: '🤪', name: 'zany face crazy wild' },
      { char: '🤨', name: 'face raised eyebrow question wonder' },
      { char: '🧐', name: 'face monocle smart class detective' },
      { char: '🤓', name: 'nerd face smart geek book' },
      { char: '😎', name: 'smiling face sunglasses cool style' },
      { char: '🤩', name: 'star struck excited shine' },
      { char: '🥳', name: 'partying face celebrate horn hat' },
      { char: '😏', name: 'smirking face smirk sly' },
      { char: '😒', name: 'unamused face bored ignore' },
      { char: '😞', name: 'disappointed face sad' },
      { char: '😔', name: 'pensive face think regret' },
      { char: '🤔', name: 'thinking face think brain wonder' },
      { char: '🤫', name: 'shushing face quiet silent shh' },
      { char: '🤯', name: 'exploding head mind blown wow' },
      { char: '😳', name: 'flushed face red cheeks surprise' },
      { char: '😱', name: 'face screaming in fear scared wow' },
      { char: '😴', name: 'sleeping face sleep zzz rest' },
      { char: '🥴', name: 'woozy face dizzy drunk' },
      { char: '🤢', name: 'nauseated face sick green' },
      { char: '🤮', name: 'face vomiting sick throw up' },
      { char: '💩', name: 'pile of poop funny brown' }
    ]
  },
  {
    name: 'Hands & Body',
    items: [
      { char: '👋', name: 'waving hand wave hello goodbye' },
      { char: '🤚', name: 'raised back of hand' },
      { char: '🖐️', name: 'hand open fingers splayed' },
      { char: '✋', name: 'raised hand stop high five' },
      { char: '🖖', name: 'vulcan salute live long prosper' },
      { char: '👌', name: 'ok hand sign correct perfect' },
      { char: '🤌', name: 'pinched fingers italian hand' },
      { char: '🤏', name: 'pinched hand small little bit' },
      { char: '✌️', name: 'victory hand peace sign' },
      { char: '🤞', name: 'crossed fingers hope luck' },
      { char: '🤟', name: 'love you gesture hand' },
      { char: '🤘', name: 'sign of the horns rock metal' },
      { char: '🤙', name: 'call me hand phone gesture' },
      { char: '👈', name: 'backhand index pointing left' },
      { char: '👉', name: 'backhand index pointing right' },
      { char: '👆', name: 'backhand index pointing up' },
      { char: '🖕', name: 'middle finger hand' },
      { char: '👇', name: 'backhand index pointing down' },
      { char: '☝️', name: 'index pointing up' },
      { char: '👍', name: 'thumbs up approve like yes' },
      { char: '👎', name: 'thumbs down disapprove unlike no' },
      { char: '✊', name: 'raised fist power strength' },
      { char: '👊', name: 'oncoming fist punch hit' },
      { char: '🤛', name: 'left facing fist' },
      { char: '🤜', name: 'right facing fist' },
      { char: '👏', name: 'clapping hands clap applaud' },
      { char: '🙌', name: 'raising hands celebrate praise' },
      { char: '👐', name: 'open hands hug' },
      { char: '🤲', name: 'palms up together pray book' },
      { char: '🙏', name: 'folded hands pray thank please' },
      { char: '✍️', name: 'writing hand pen write' },
      { char: '💪', name: 'flexed biceps muscle power gym strong' }
    ]
  },
  {
    name: 'Objects & Web',
    items: [
      { char: '🎉', name: 'parti popper celebrate success' },
      { char: '🏆', name: 'trophy prize winner first place' },
      { char: '🎁', name: 'wrapped gift present surprise' },
      { char: '📅', name: 'calendar date schedule' },
      { char: '⏰', name: 'alarm clock time timer' },
      { char: '⏳', name: 'hourglass flowing sand time' },
      { char: '💰', name: 'money bag dollar rich cash' },
      { char: '💳', name: 'credit card payment buy' },
      { char: '🛒', name: 'shopping cart buy store' },
      { char: '🎓', name: 'graduation cap student university degree' },
      { char: '📚', name: 'books read learn library study' },
      { char: '🖊️', name: 'pen write draw signature' },
      { char: '🔑', name: 'key unlock access secret' },
      { char: '🔒', name: 'locked secure close' },
      { char: '🔓', name: 'unlocked open free' },
      { char: '🛡️', name: 'shield guard security protect' },
      { char: '❤️', name: 'red heart love like' },
      { char: '⭐', name: 'star gold' }
    ]
  }
];
