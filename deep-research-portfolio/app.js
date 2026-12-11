const seen=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('in')}),{threshold:.08});
document.querySelectorAll('.section>*,.pipeline article,.decision-grid article').forEach(element=>{element.classList.add('reveal');seen.observe(element)});
