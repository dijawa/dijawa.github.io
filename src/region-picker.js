import { view } from './view-size.js';
const normalize = text => text.toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,' ').trim();

function searchKey(option,group) {
  return normalize([option.text,group,option.value,option.dataset?.alias].join(' '));
}

export function setupRegionPicker() {
  const select = document.getElementById('region');
  const trigger = document.getElementById('jump');
  const menu = document.getElementById('regionMenu');
  const input = document.getElementById('regionSearch');
  const list = document.getElementById('regionOptions');
  const empty = document.getElementById('regionEmpty');
  const groups = new Map(), items = [];
  let matches = [], active = -1;

  // Keep the presets and optgroup order in sync with the camera destinations.
  for (const option of select.options) {
    if (!option.value) continue;
    const group = option.closest('optgroup')?.label;
    if (group && !groups.has(group)) {
      const section = document.createElement('div');
      section.setAttribute('role','group');
      section.setAttribute('aria-label',group);
      const title = document.createElement('span');
      title.textContent = group;
      section.append(title);
      groups.set(group,section);
      list.append(section);
    }
    const row = document.createElement('div');
    row.id = 'region-' + option.value;
    row.setAttribute('role','option');
    row.textContent = option.text;
    const item = {row,option,key:searchKey(option,group)};
    row.onclick = () => choose(option);
    row.onpointermove = e => {
      if (e.pointerType==='mouse' && (e.movementX || e.movementY)) highlight(matches.indexOf(item));
    };
    items.push(item);
    (groups.get(group) || list).append(row);
  }

  document.addEventListener('languagechange',()=>{
    for(const item of items){
      const group=item.option.closest('optgroup')?.label;
      item.key=searchKey(item.option,group);
    }
    if(!menu.hidden)filter();
  });
  function highlight(index) {
    if (active===index) return;
    matches[active]?.row.setAttribute('aria-selected','false');
    active = index;
    const row = matches[index]?.row;
    if (!row) return input.removeAttribute('aria-activedescendant');
    row.setAttribute('aria-selected','true');
    input.setAttribute('aria-activedescendant',row.id);
  }
  function filter() {
    highlight(-1);
    const words = normalize(input.value).replace(/\bpik([12])\b/g,'pik $1').replace(/\bscentia\b/g,'scientia')
      .replace(/\bbeeze\b/g,'breeze').replace(/\bbossgil\b/g,'bosgil')
      .replace(/\bbandar (?:jskarta|jakarta)\b/g,'bandar djakarta').split(' ');
    matches = items.filter(({key,row}) => {
      row.hidden = !words.every(word => key.includes(word));
      return !row.hidden;
    });
    for (const section of groups.values()) section.hidden = !section.querySelector('[role=option]:not([hidden])');
    empty.hidden = matches.length>0;
    list.scrollTop = 0;
    if (words[0] && matches.length) highlight(0);
  }
  function position() {
    if (menu.hidden) return;
    const left = trigger.getBoundingClientRect().left*view.zoom;
    const top = Math.ceil(trigger.parentElement.getBoundingClientRect().bottom*view.zoom)+8;
    menu.style.left = (view.w<=560 ? 12 : Math.min(left,view.w-menu.offsetWidth-12))+'px';
    menu.style.top = top+'px';
    menu.style.maxHeight = Math.min(470,(window.visualViewport?.height*view.zoom || view.h)-top-12)+'px';
  }
  function toggle(open,restoreFocus=true) {
    menu.hidden = !open;
    trigger.setAttribute('aria-expanded',open);
    input.setAttribute('aria-expanded',open);
    if (open) {
      input.value = '';
      filter();
      position();
      input.focus({preventScroll:true});
    } else if (restoreFocus) trigger.focus({preventScroll:true});
  }
  function choose(option) {
    toggle(false);
    select.value = option.value;
    select.dispatchEvent(new Event('change',{bubbles:true}));
  }
  trigger.onclick = () => toggle(menu.hidden);
  input.oninput = filter;
  input.onkeydown = e => {
    if (e.isComposing) return;
    if (e.key==='Escape') {
      e.preventDefault();
      e.stopPropagation();
      toggle(false);
    } else if (e.key==='Enter' && matches[active]) {
      e.preventDefault();
      choose(matches[active].option);
    } else if (matches.length && (e.key==='ArrowDown' || e.key==='ArrowUp')) {
      e.preventDefault();
      const next = e.key==='ArrowDown' ? active+1 : active<=0 ? matches.length-1 : active-1;
      highlight(next % matches.length);
      matches[active].row.scrollIntoView({block:'nearest'});
    }
  };
  const dismiss = e => {
    if (!menu.hidden && !menu.contains(e.target) && !trigger.contains(e.target)) toggle(false,false);
  };
  document.addEventListener('pointerdown',dismiss);
  document.addEventListener('focusin',dismiss);
  window.addEventListener('resize',position);
  window.visualViewport?.addEventListener('resize',position);
}
