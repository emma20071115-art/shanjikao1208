(() => {
  'use strict';
  const categories = ['全部','自然意象','情感','生活美食','現代流行'];
  const state = {category:'全部', dialect:'sixian', template:SONG_TEMPLATES[0], toastTimer:null, planCount:1};
  const $ = (selector) => document.querySelector(selector);
  const wordGrid = $('#wordGrid');
  const searchInput = $('#searchInput');
  const draft = $('#lyricsDraft');
  const esc = (value) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  function initFilters(){
    $('#categoryFilters').innerHTML = categories.map((name, i) => `<button class="filter-btn${i===0?' active':''}" data-category="${esc(name)}" aria-pressed="${i===0}">${esc(name)}</button>`).join('');
    $('#categoryFilters').addEventListener('click', e => {const button=e.target.closest('[data-category]');if(!button)return;state.category=button.dataset.category;$('#categoryFilters').querySelectorAll('button').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});renderWords();});
  }
  function renderWords(){
    const query=searchInput.value.trim().toLocaleLowerCase();
    const words=DICTIONARY_DATA.filter(item=>{
      const matchesCategory=state.category==='全部'||item.category===state.category;
      const haystack=[item.hanzi,item.sixian,item.hailu,item.mandarin,item.english,item.japanese,item.rhyme,item.category].join(' ').toLocaleLowerCase();
      return matchesCategory&&(!query||haystack.includes(query));
    });
    $('#resultCount').textContent=`${words.length} 個詞彙`;
    $('#emptyState').classList.toggle('hidden',words.length>0);
    wordGrid.innerHTML=words.map(item=>{
      const roman=item[state.dialect];
      return `<article class="word-card"><div class="word-card-top"><div><div class="hanzi">${esc(item.hanzi)}</div><div class="roman">${esc(roman)}</div><div class="roman-label">${state.dialect==='sixian'?'四縣腔':'海陸腔'} 拼音</div></div><span class="category-tag">${esc(item.category)}</span></div><div class="word-meaning"><div><span>MANDARIN</span><b>${esc(item.mandarin)}</b></div><div><span>ENGLISH</span><b>${esc(item.english)}</b></div><div><span>日本語 / ROMAJI</span><b>${esc(item.japanese)}</b></div><div><span>押韻韻母</span><b class="rhyme-tag">-${esc(item.rhyme)}</b></div></div><div class="word-card-bottom"><span class="rhyme-tag">RHYME · ${esc(item.rhyme)}</span><button class="add-word" data-word="${esc(item.id)}">＋ 加入歌詞草稿</button></div></article>`;
    }).join('');
  }
  function populateSelectors(){
    const themes=[...new Set(SONG_TEMPLATES.map(t=>t.theme))];
    const genres=[...new Set(SONG_TEMPLATES.map(t=>t.genre))];
    $('#themeSelect').innerHTML=themes.map((v,i)=>`<option value="${i}">${esc(v)}</option>`).join('');
    $('#genreSelect').innerHTML=genres.map((v,i)=>`<option value="${i}">${esc(v)}</option>`).join('');
    $('#themeSelect').value='0';$('#genreSelect').value='0';
  }
  function syncDraftCount(){const count=[...draft.value].filter(c=>!/[\s\[\]]/.test(c)).length;$('#draftWords').textContent=`${count} 字`;$('#lyricsOutput').value=draft.value;}
  function updatePlan(template){
    state.template=template;
    $('#planTheme').textContent=template.theme;$('#planGenre').textContent=template.genre.toUpperCase();$('#planMood').textContent=`# ${template.mood}`;$('#planBpm').textContent=template.bpm;$('#lyricsDraft').value=template.lyrics_template;syncDraftCount();updateStyle();
  }
  function updateStyle(){
    const t=state.template;
    const genreMap={'山城 City Pop':'hakka city pop','木吉他民謠':'hakka acoustic folk','Lo-fi 讀書節拍':'hakka lo-fi','客家搖滾':'hakka rock','電子國風':'hakka electronic folk','溫馨抒情':'hakka sentimental ballad'};
    const moodMap={'懷舊而明亮':'nostalgic, bright','安靜而溫柔':'calm, tender','沉靜而專注':'focused, mellow','熱血而驕傲':'energetic, proud','空靈而神秘':'ethereal, mystical','安心而真摯':'warm, heartfelt'};
    const voice=t.vocals.toLowerCase().replace(/[^a-z ,'-]/g,'').replace(/\s+/g,' ').trim();
    $('#styleOutput').value=[genreMap[t.genre]||'hakka pop',...t.instruments,voice,...(moodMap[t.mood]||['warm']),`${t.bpm} bpm`].join(', ');
  }
  function selectTemplate(){
    const themeIndex=Number($('#themeSelect').value);const genreIndex=Number($('#genreSelect').value);
    const theme=SONG_TEMPLATES[themeIndex];
    const matches=SONG_TEMPLATES.filter(t=>t.genre===SONG_TEMPLATES[genreIndex].genre);
    return matches.find(t=>t.theme===theme.theme)||matches[0]||theme;
  }
  function showToast(message){const toast=$('#toast');toast.textContent=message;toast.classList.add('show');clearTimeout(state.toastTimer);state.toastTimer=setTimeout(()=>toast.classList.remove('show'),2300);}
  function insertWord(item){
    const insertion=`${item.hanzi}(${item[state.dialect]})`;
    const start=draft.selectionStart??draft.value.length;const end=draft.selectionEnd??start;
    const before=draft.value.slice(0,start);const after=draft.value.slice(end);
    const spacer=before&&!/[\s\n]$/.test(before)?' ':'';
    draft.value=before+spacer+insertion+after;const cursor=(before+spacer+insertion).length;draft.focus();draft.setSelectionRange(cursor,cursor);syncDraftCount();showToast(`「${item.hanzi}」已加入歌詞草稿`);
  }
  async function copyOutput(id){
    const field=document.getElementById(id);const text=field.value;
    try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);}else{field.focus();field.select();const ok=document.execCommand('copy');field.setSelectionRange(0,0);if(!ok)throw new Error('Clipboard unavailable');}showToast('已複製到剪貼簿！');}
    catch(error){field.focus();field.select();showToast('無法自動複製，請按 Ctrl+C 複製');}
  }
  initFilters();populateSelectors();updatePlan(SONG_TEMPLATES[0]);
  searchInput.addEventListener('input',renderWords);
  $('#categoryFilters').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.target.click();}});
  document.querySelectorAll('.dialect-btn').forEach(button=>button.addEventListener('click',()=>{state.dialect=button.dataset.dialect;document.querySelectorAll('.dialect-btn').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});renderWords();}));
  wordGrid.addEventListener('click',e=>{const button=e.target.closest('[data-word]');if(!button)return;const item=DICTIONARY_DATA.find(word=>word.id===button.dataset.word);if(item)insertWord(item);});
  $('#themeSelect').addEventListener('change',()=>updatePlan(selectTemplate()));$('#genreSelect').addEventListener('change',()=>updatePlan(selectTemplate()));
  $('#sparkButton').addEventListener('click',()=>{const template=SONG_TEMPLATES[Math.floor(Math.random()*SONG_TEMPLATES.length)];$('#themeSelect').value=String(SONG_TEMPLATES.findIndex(t=>t.theme===template.theme));$('#genreSelect').value=String(SONG_TEMPLATES.findIndex(t=>t.genre===template.genre));state.planCount++;$('#planNumber').textContent=String(state.planCount).padStart(2,'0');updatePlan(template);$('#planCard').scrollIntoView({behavior:'smooth',block:'nearest'});showToast('新的創作企劃已準備好 ✳');});
  draft.addEventListener('input',syncDraftCount);$('#clearDraft').addEventListener('click',()=>{draft.value='';syncDraftCount();draft.focus();});
  document.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',()=>copyOutput(button.dataset.copy)));
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();searchInput.focus();searchInput.select();}if(e.key==='Escape'&&document.activeElement===searchInput){searchInput.value='';renderWords();searchInput.blur();}});
  renderWords();
})();
