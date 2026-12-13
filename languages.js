'use strict';
const modes={en:'English',ur:'Roman Urdu',both:'English + Roman Urdu'};
const normalize=v=>Object.hasOwn(modes,v)?v:'en';
function instruction(v){return {en:'Write in clear, professional English.',ur:'Write in natural, professional Roman Urdu (Latin alphabet only, not Urdu script). Keep technical terms in English where helpful.',both:'Write a concise professional English answer first, then the same meaning in natural Roman Urdu (Latin alphabet only), with headings English and Roman Urdu. Do not omit key points in either version.'}[normalize(v)]+' Be welcoming, do not overwhelm human participants, never automatically address or tag a human, and do not pretend to be human.'}
module.exports={modes,normalize,instruction};
