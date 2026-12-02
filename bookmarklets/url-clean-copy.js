// @name URL CleanCopy
// @description 表示中のページのURLから「?」以降と「#」以降を取り除いてコピーする（YouTube の動画は v= だけ残す）
// @version 1.0.0
// @license MIT License
// @author securecat
// @updated 2026-12-02
(function(){var u=new URL(location.href);var text=u.origin+u.pathname;var v=u.searchParams.get('v');if(/(^|\.)youtube\.com$/.test(u.hostname)&&v)text+='?v='+encodeURIComponent(v);var copied=false;var onCopy=function(e){e.clipboardData.setData('text/plain',text);e.preventDefault();copied=true;};window.addEventListener('copy',onCopy,true);try{document.execCommand('copy');}catch(e){}window.removeEventListener('copy',onCopy,true);if(copied)return;var fallback=function(){prompt('クリップボードにコピーできませんでした。次のURLを選択してコピーしてください。',text);};if(navigator.clipboard){navigator.clipboard.writeText(text).catch(fallback);}else{fallback();}})();
