import React, { useState, useRef, useEffect } from 'react';
import { formatters, EMOJI_CATEGORIES, cleanFonts, toggleInlineCode, clearFormatting } from '../utils/linkedinFormatter';

// Simple SVG Icons
const IconCopy = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>;
const IconUndo = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>;
const IconRedo = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"/></svg>;
const IconSmile = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>;
const IconCheck = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
const IconSearch = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;

const MAX_CHARS = 3000;

export default function LinkedInFormatter() {
  const [text, setText] = useState('');
  const [history, setHistory] = useState(['']);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [showSymbols, setShowSymbols] = useState(false);
  const [emojiSearch, setEmojiSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const textareaRef = useRef(null);

  // Close symbols dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (showSymbols && !e.target.closest('.symbols-container')) {
        setShowSymbols(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showSymbols]);

  const updateText = (newText) => {
    setText(newText);
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newText);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setText(history[historyIndex - 1]);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setText(history[historyIndex + 1]);
    }
  };

  const applyFormatting = (formatType) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    
    if (start === end) return; 

    const selectedText = text.substring(start, end);
    let formattedText = '';

    if (formatType === 'inlineCode') {
      formattedText = toggleInlineCode(selectedText);
    } else if (formatType === 'clearFormatting') {
      formattedText = clearFormatting(selectedText);
    } else {
      const cleanSelectedText = cleanFonts(selectedText);
      const formatter = formatters[formatType];
      if (!formatter) return;
      
      formattedText = formatter(cleanSelectedText);
      
      // Revert if applying same style twice (toggle off)
      if (formattedText === selectedText) {
        formattedText = cleanSelectedText;
      }
    }
    
    const newText = text.substring(0, start) + formattedText + text.substring(end);
    updateText(newText);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start, start + formattedText.length);
    }, 0);
  };

  const insertSymbol = (symbol) => {
    const textarea = textareaRef.current;
    const start = textarea?.selectionStart || text.length;
    const end = textarea?.selectionEnd || text.length;
    
    const newText = text.substring(0, start) + symbol + text.substring(end);
    updateText(newText);
    
    setTimeout(() => {
      textarea?.focus();
      textarea?.setSelectionRange(start + symbol.length, start + symbol.length);
    }, 0);
  };

  const copyToClipboard = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text', err);
    }
  };

  const remainingChars = MAX_CHARS - text.length;
  const isNearLimit = remainingChars <= 100;
  const isOverLimit = remainingChars < 0;

  // Filter Emojis & Symbols based on Search & Category
  const getFilteredEmojis = () => {
    const searchLower = emojiSearch.toLowerCase();
    const allItems = EMOJI_CATEGORIES.flatMap(cat => cat.items);

    if (searchLower) {
      return allItems.filter(item => item.name.toLowerCase().includes(searchLower));
    }

    if (activeCategory === 'All') {
      return allItems;
    }

    const matchedCat = EMOJI_CATEGORIES.find(cat => cat.name.includes(activeCategory));
    return matchedCat ? matchedCat.items : [];
  };

  const filteredItems = getFilteredEmojis();

  // Category labels for tab list
  const categoryTabs = ['All', 'Separators', 'Arrows', 'Checkmarks', 'Stars', 'Business', 'Smileys', 'Hands', 'Objects'];

  return (
    <div className="min-h-screen p-4 md:p-8 font-sans text-[#24334a] selection:bg-brand-200 selection:text-brand-900">
      <div className="max-w-6xl mx-auto space-y-6">
        
        <header className="text-center space-y-3 mb-6 pt-4">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-brand-900 drop-shadow-sm">
            LinkedIn Post Formatter
          </h1>
          <p className="text-brand-700 max-w-2xl mx-auto text-base md:text-lg">
            A professional rich text editor designed specifically for LinkedIn posts. Style fonts, add emoji lists, and preview your design.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          
          {/* Editor Column */}
          <div className="flex flex-col bg-[#f4f8fb] rounded-2xl shadow-xl shadow-brand-200/50 border border-brand-200 overflow-hidden transition-all focus-within:ring-4 focus-within:ring-brand-200/40 focus-within:border-brand-400">
            
            {/* Toolbar */}
            <div className="bg-brand-100/50 border-b border-brand-200 p-3 flex flex-col gap-3">
              <div className="flex flex-wrap gap-2 items-center justify-between">
                
                {/* 12 Font Styling Buttons */}
                <div className="flex items-center flex-wrap gap-1.5 bg-[#f4f8fb] rounded-xl shadow-sm border border-brand-200 p-1">
                  <button onClick={() => applyFormatting('bold')} className="w-9 h-9 flex items-center justify-center rounded-lg text-brand-800 hover:bg-brand-200 font-bold text-lg transition-colors" title="Bold (Sans-Serif)">𝗕</button>
                  <button onClick={() => applyFormatting('italic')} className="w-9 h-9 flex items-center justify-center rounded-lg text-brand-800 hover:bg-brand-200 italic text-lg transition-colors" title="Italic (Sans-Serif)">𝘐</button>
                  <button onClick={() => applyFormatting('inlineCode')} className="w-9 h-9 flex items-center justify-center rounded-lg text-brand-800 hover:bg-brand-200 text-lg transition-colors" title="Inline Code">&lt;&gt;</button>
                  <button onClick={() => applyFormatting('clearFormatting')} className="w-9 h-9 flex items-center justify-center rounded-lg text-brand-800 hover:bg-brand-200 text-lg transition-colors" title="Clear Formatting">Tx</button>
                  <button onClick={() => applyFormatting('monospace')} className="w-9 h-9 flex items-center justify-center rounded-lg text-brand-800 hover:bg-brand-200 text-lg transition-colors" title="Monospace">𝚃</button>
                  <button onClick={() => applyFormatting('script')} className="w-9 h-9 flex items-center justify-center rounded-lg text-brand-800 hover:bg-brand-200 text-lg transition-colors" title="Cursive / Script">𝒯</button>
                  <button onClick={() => applyFormatting('doubleStruck')} className="w-9 h-9 flex items-center justify-center rounded-lg text-brand-800 hover:bg-brand-200 text-lg transition-colors" title="Double Struck">𝕋</button>
                  <button onClick={() => applyFormatting('fraktur')} className="w-9 h-9 flex items-center justify-center rounded-lg text-brand-800 hover:bg-brand-200 text-lg transition-colors" title="Fraktur / Gothic">𝔗</button>
                  <button onClick={() => applyFormatting('smallCaps')} className="w-9 h-9 flex items-center justify-center rounded-lg text-brand-800 hover:bg-brand-200 text-lg transition-colors font-semibold" title="Small Caps">ᴛ</button>
                  <button onClick={() => applyFormatting('circled')} className="w-9 h-9 flex items-center justify-center rounded-lg text-brand-800 hover:bg-brand-200 text-lg transition-colors" title="Circled">①</button>
                  <button onClick={() => applyFormatting('circledInverted')} className="w-9 h-9 flex items-center justify-center rounded-lg text-brand-800 hover:bg-brand-200 text-lg transition-colors" title="Circled Inverted">❶</button>
                  <button onClick={() => applyFormatting('squared')} className="w-9 h-9 flex items-center justify-center rounded-lg text-brand-800 hover:bg-brand-200 text-lg transition-colors" title="Squared">🄲</button>
                </div>

                {/* Symbols Picker Button */}
                <div className="relative symbols-container bg-[#f4f8fb] rounded-xl shadow-sm border border-brand-200 p-1 flex items-center">
                  <button
                    onClick={() => setShowSymbols(!showSymbols)}
                    className={`w-9 h-9 flex items-center justify-center rounded-lg transition-all ${showSymbols ? 'bg-brand-200 text-brand-900' : 'text-brand-700 hover:bg-brand-200'}`}
                    title="Insert Symbols & Emojis"
                  >
                    <IconSmile />
                  </button>
                  
                  {showSymbols && (
                    <div className="absolute top-full right-0 lg:left-0 mt-2 w-80 md:w-96 bg-[#f4f8fb] border border-brand-200 rounded-2xl shadow-2xl p-4 z-20 max-h-[420px] overflow-y-auto flex flex-col gap-3">
                      
                      {/* Search Emojis */}
                      <div className="relative flex items-center bg-[#fdfdfd] border border-brand-200 rounded-xl px-3 py-1.5 focus-within:border-brand-400">
                        <span className="text-brand-400 mr-2"><IconSearch /></span>
                        <input
                          type="text"
                          value={emojiSearch}
                          onChange={(e) => setEmojiSearch(e.target.value)}
                          placeholder="Search emoji/symbol..."
                          className="w-full text-sm focus:outline-none bg-transparent"
                        />
                        {emojiSearch && (
                          <button onClick={() => setEmojiSearch('')} className="text-brand-400 hover:text-brand-600 text-xs">Clear</button>
                        )}
                      </div>

                      {/* Categories list */}
                      {!emojiSearch && (
                        <div className="flex gap-1 overflow-x-auto pb-1 text-xs no-scrollbar select-none border-b border-brand-100">
                          {categoryTabs.map((tab) => (
                            <button
                              key={tab}
                              onClick={() => setActiveCategory(tab)}
                              className={`px-2.5 py-1 rounded-full whitespace-nowrap font-medium transition-colors ${activeCategory === tab ? 'bg-brand-500 text-[#fdfdfd]' : 'bg-brand-100 hover:bg-brand-200 text-brand-800'}`}
                            >
                              {tab}
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Emojis Grid */}
                      <div className="grid grid-cols-6 md:grid-cols-8 gap-2 overflow-y-auto pr-1">
                        {filteredItems.map((item, idx) => (
                          <button
                            key={idx}
                            onClick={() => insertSymbol(item.char)}
                            className={`h-9 flex items-center justify-center hover:bg-brand-200 rounded-lg text-xl transition-colors ${item.char.length > 2 ? 'col-span-6 md:col-span-8 bg-brand-100 text-sm font-medium p-1' : ''}`}
                            title={item.name}
                          >
                            {item.char}
                          </button>
                        ))}
                        {filteredItems.length === 0 && (
                          <div className="col-span-full py-6 text-center text-sm text-brand-400">No matching symbols found.</div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* History Actions */}
                <div className="flex items-center gap-1 bg-[#f4f8fb] rounded-xl shadow-sm border border-brand-200 p-1">
                  <button
                    onClick={handleUndo}
                    disabled={historyIndex === 0}
                    className="p-2 rounded-lg text-brand-700 hover:bg-brand-200 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
                    title="Undo"
                  >
                    <IconUndo />
                  </button>
                  <button
                    onClick={handleRedo}
                    disabled={historyIndex === history.length - 1}
                    className="p-2 rounded-lg text-brand-700 hover:bg-brand-200 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
                    title="Redo"
                  >
                    <IconRedo />
                  </button>
                </div>
              </div>
            </div>

            {/* Text Area */}
            <textarea
              ref={textareaRef}
              value={text}
              onChange={(e) => updateText(e.target.value)}
              placeholder="Write your LinkedIn post here...&#10;&#10;Select text to apply formatting styles or use the emoji/symbol library!"
              className="w-full min-h-[480px] p-6 lg:p-8 resize-y focus:outline-none bg-transparent text-[#24334a] text-lg leading-relaxed placeholder:text-brand-300"
            />
            
            {/* Footer */}
            <div className="bg-brand-100/30 border-t border-brand-200 p-4 lg:p-5 flex items-center justify-between">
              <div className={`text-sm font-semibold transition-colors ${isOverLimit ? 'text-red-500 font-bold' : isNearLimit ? 'text-amber-500' : 'text-brand-600'}`}>
                {text.length.toLocaleString()} <span className="font-normal opacity-70">/ {MAX_CHARS.toLocaleString()} characters</span>
              </div>
              <button
                onClick={copyToClipboard}
                disabled={!text}
                className={`relative overflow-hidden flex items-center gap-2.5 px-6 py-3 rounded-xl font-bold text-[15px] transition-all duration-300
                  ${!text 
                    ? 'bg-brand-100 text-brand-400 cursor-not-allowed border border-brand-200' 
                    : copied 
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30' 
                      : 'bg-brand-600 hover:bg-brand-700 text-white shadow-lg shadow-brand-600/30 hover:-translate-y-0.5'
                  }`}
              >
                {copied ? <IconCheck /> : <IconCopy />}
                <span>{copied ? 'Copied to Clipboard!' : 'Copy to Clipboard'}</span>
              </button>
            </div>
          </div>

          {/* Preview Column */}
          <div className="flex flex-col h-full hidden lg:flex relative">
            <div className="absolute -left-3 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-brand-200 to-transparent"></div>
            
            <div className="flex items-center gap-3 mb-3 pl-4">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-500"></span>
              </span>
              <h2 className="text-xs font-bold uppercase tracking-widest text-brand-600">
                LinkedIn Live Preview
              </h2>
            </div>
            
            <div className="bg-[#f4f8fb] rounded-2xl shadow-xl shadow-brand-200/40 border border-brand-200 p-8 flex-1 text-[15px] leading-[1.6] text-[#000000e6] font-[system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif] whitespace-pre-wrap break-words ml-4">
              {text || (
                <div className="flex flex-col items-center justify-center h-full text-brand-300 text-center space-y-4 py-20">
                  <div className="w-16 h-16 rounded-full bg-brand-100 flex items-center justify-center text-brand-600">
                    <IconSmile />
                  </div>
                  <p className="max-w-xs text-sm">Your formatted post preview will render here, matching exactly how it looks on LinkedIn.</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
