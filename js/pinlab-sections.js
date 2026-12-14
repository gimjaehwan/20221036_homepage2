(() => {
  'use strict';
  const tabs = [...document.querySelectorAll('[data-rule]')];
  if (tabs.length) {
    const examples = [
      { rolls: ['3　6','5　4','6　2'], totals: [9,18,26], equation: '3 + 6 = 9점', text: '두 번의 투구가 한 프레임을 만듭니다. 다음 프레임 점수를 차례로 더해갑니다.' },
      { rolls: ['X','7　2','6　3'], totals: [19,28,37], equation: '10 + 7 + 2 = 19점', text: '스트라이크는 다음 두 투구까지 기다립니다. 2프레임의 7점과 2점을 더해 첫 프레임은 19점입니다.' },
      { rolls: ['7　/','4　2','8　1'], totals: [14,20,29], equation: '10 + 4 = 14점', text: '스페어는 다음 한 투구가 보너스입니다. 2프레임 첫 투구 4점을 더해 첫 프레임은 14점입니다.' },
      { rolls: ['7　2','6　3','8　1'], totals: [9,18,27], equation: '7 + 2 = 9점', text: '핀 하나가 남았으므로 쓰러뜨린 9핀만 반영합니다. 다음 프레임의 투구가 보너스로 붙지 않습니다.' }
    ];
    const tablist = document.querySelector('.rule-tabs');
    tablist.setAttribute('role','tablist');
    const panels = [...document.querySelectorAll('.rule-lesson')];
    tabs.forEach((tab,i) => {
      tab.setAttribute('role','tab'); tab.setAttribute('aria-controls',panels[i].id);
      panels[i].setAttribute('role','tabpanel'); panels[i].setAttribute('aria-labelledby',tab.id);
      panels[i].tabIndex = 0;
      tab.addEventListener('click',()=>select(i));
      tab.addEventListener('keydown',event=>{
        let next;
        if (event.key==='ArrowRight') next=(i+1)%tabs.length;
        else if (event.key==='ArrowLeft') next=(i+tabs.length-1)%tabs.length;
        else if (event.key==='Home') next=0;
        else if (event.key==='End') next=tabs.length-1;
        if (next!==undefined) { event.preventDefault(); select(next); tabs[next].focus(); }
      });
    });
    function select(index) {
      tabs.forEach((tab,i)=>{ tab.setAttribute('aria-selected',String(i===index)); tab.tabIndex=i===index?0:-1; panels[i].hidden=i!==index; });
      const example=examples[index];
      example.rolls.forEach((roll,i)=>{document.getElementById(`frame-roll-${i}`).textContent=roll; document.getElementById(`frame-total-${i}`).textContent=example.totals[i];});
      document.getElementById('rule-equation').textContent=example.equation;
      document.getElementById('rule-explanation').textContent=example.text;
      document.getElementById('score-example-caption').textContent=`${tabs[index].querySelector('span').textContent} · 첫 세 프레임의 계산 예시`;
    }
    select(0);
  }
  const steps=[...document.querySelectorAll('.approach-step')];
  if (steps.length && 'IntersectionObserver' in window) {
    const observer=new IntersectionObserver(entries=>{
      const entry=entries.filter(item=>item.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
      if (!entry) return;
      document.querySelectorAll('.approach-map a').forEach(link=>{
        if(link.hash===`#${entry.target.id}`) link.setAttribute('aria-current','step'); else link.removeAttribute('aria-current');
      });
    },{threshold:[.2,.5,.8]});
    steps.forEach(step=>observer.observe(step));
  }
})();
