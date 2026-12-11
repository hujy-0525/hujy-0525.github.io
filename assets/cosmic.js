(() => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const path = location.pathname.replace(/\/+$/, '') || '/';

  const heroProducts = `
    <div class="hero-product-stage">
      <a class="hero-product-window hero-product-zhixu" href="/projects/zhixu/" aria-label="查看知序项目案例">
        <div class="hero-product-bar"><i></i><i></i><i></i><span>知序 · 材料库</span><b>01</b></div>
        <div class="hero-product-image"><img src="/assets/project-covers/zhixu-home.png" alt="知序产品主页" width="2486" height="1204" decoding="async"></div>
        <div class="hero-product-label"><span>KNOWLEDGE WORKFLOW</span><strong>知序</strong><em>查看项目 ↗</em></div>
      </a>
      <a class="hero-product-window hero-product-research" href="/projects/deep-research/" aria-label="查看深度研究助手项目案例">
        <div class="hero-product-bar"><i></i><i></i><i></i><span>深度研究助手 · 新建研究</span><b>02</b></div>
        <div class="hero-product-image"><img src="/assets/project-covers/deep-research-home.png" alt="深度研究助手产品主页" width="1104" height="1152" decoding="async"></div>
        <div class="hero-product-label"><span>MULTI-STEP RESEARCH AGENT</span><strong>深度研究助手</strong><em>查看项目 ↗</em></div>
      </a>
    </div>`;

  const enhanceHome = () => {
    const main = document.querySelector('main');
    const hero = document.querySelector('.hero');
    if (!main || !hero) return;

    hero.id = 'home';
    hero.classList.add('cosmic-hero');
    const copy = hero.firstElementChild;
    copy.classList.add('hero-copy');
    copy.innerHTML = `
      <div class="paper-label"><span></span>浙江大学 · 硕士</div>
      <h1><span>您好，</span><span>我叫 <em>胡嘉育</em></span></h1>
      <p class="role-line"><span>努力转行</span> AI 产品经理 <i>ing</i><b aria-hidden="true"></b></p>
      <div class="hero-intro">
        <p>以大模型、Agent 与数据分析为核心，构建技术、产品、业务复合知识体系。</p>
        <p>拥有多段 AI 产品实习与 Agent 项目经验，熟悉从需求挖掘到上线验证的全流程协作。</p>
      </div>
      <div class="capability-list" aria-label="核心能力"><span>需求挖掘</span><span>指标拆解</span><span>评测体系建设</span><span>BadCase 优化</span><span>Agent 产品</span><span>0-1 产品闭环</span></div>
      <div class="actions"><a class="btn" href="#experience">实习经历</a><a class="btn secondary" href="#projects">浏览作品</a></div>`;

    const art = hero.querySelector('.hero-art');
    if (art) {
      art.innerHTML = heroProducts;
      art.classList.add('hero-products-art');
      art.setAttribute('aria-label', '知序与深度研究智能体产品窗口');
    }

    const sections = [...main.querySelectorAll(':scope > section.section')];
    const about = sections[0];
    const experience = sections[1];
    const method = sections[2];
    const projects = sections[3];

    if (about) {
      about.id = 'education';
      about.classList.add('education-section');
      about.innerHTML = `<div class="container">
        <div class="section-head"><div class="section-no">01 / EDUCATION</div><h2>教育背景</h2></div>
        <div class="education-timeline">
          <article class="education-item"><time>2024 — 2027</time><div><div class="school-heading"><h3>浙江大学</h3><button class="campus-trigger" type="button" data-campus="zju" aria-haspopup="dialog" aria-label="预览并查看浙江大学校园图片"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.1 7-12A7 7 0 1 0 5 9c0 5.9 7 12 7 12Z"/><circle cx="12" cy="9" r="2.4"/></svg><span>查看校园</span></button><div class="campus-hover-preview" aria-hidden="true"><div class="campus-placeholder campus-zju"><i></i><b>浙江大学</b><small>8 张校园记忆</small></div><p>点击展开记忆胶片</p></div></div><p class="degree">硕士</p><ul><li>肠道微生物群代谢物的仿生合成</li><li>靶向蛋白质降解相关研究</li><li>一种新型 AHR 激动剂 · 专利申请中</li></ul></div></article>
          <article class="education-item"><time>2020 — 2024</time><div><div class="school-heading"><h3>山东大学</h3><button class="campus-trigger" type="button" data-campus="sdu" aria-haspopup="dialog" aria-label="预览并查看山东大学校园图片"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.1 7-12A7 7 0 1 0 5 9c0 5.9 7 12 7 12Z"/><circle cx="12" cy="9" r="2.4"/></svg><span>查看校园</span></button><div class="campus-hover-preview" aria-hidden="true"><div class="campus-placeholder campus-sdu"><i></i><b>山东大学</b><small>8 张校园记忆</small></div><p>点击展开记忆胶片</p></div></div><p class="degree">本科</p><ul><li>药学院秘书处部长 · 多方资源协调与跨部门项目管理</li><li>“互联网＋”大学生创新创业大赛核心成员 · 省级银奖</li></ul><p class="honors">2024 山东大学优秀毕业生 · 连续两年三等学业奖学金 · 山东大学学术文化组织先进个人 · 山东大学优秀部长</p></div></article>
        </div></div>`;
    }
    if (experience) { experience.id = 'experience'; experience.classList.add('home-experience'); }
    if (method) {
      method.classList.add('method-section');
      method.innerHTML = `<div class="container method-framework">
        <div class="section-head"><div class="section-no">03 / METHOD</div><h2>把不确定的问题，转成可验证的工作。</h2></div>
        <article class="method-layer method-general">
          <header><span>GENERAL PRODUCT METHOD</span><h3>通用产品方法</h3></header>
          <div class="method-steps">
            <div><b>WHY</b><h4>定义问题</h4><p>理解用户需求，明确自身体验与竞品的 gap，并确定北极星指标。</p></div>
            <i aria-hidden="true">→</i>
            <div><b>HOW</b><h4>拆解瓶颈</h4><p>拆解目标影响因素与完整链路，定位关键环节，制定解决策略。</p></div>
            <i aria-hidden="true">→</i>
            <div><b>WHAT</b><h4>判断投入</h4><p>综合影响规模、变化趋势与落地成本评估 ROI，确定治理优先级。</p></div>
          </div>
        </article>
        <div class="method-transition" aria-label="从通用产品方法递进到 AI 产品方法"><span aria-hidden="true">↓</span><div><b>落到 AI 产品，还需管控一种新的不确定性</b><p>AI 是概率系统，输出天然存在波动；产品工作需要让模型更稳定地产生我们希望的结果。</p></div></div>
        <article class="method-layer method-ai">
          <header><span>AI PRODUCT METHOD</span><h3>AI 产品方法</h3></header>
          <div class="method-steps ai-steps">
            <div><b>01</b><h4>定义理想态</h4><p>理解具体用户场景与目标，回答“在这里，什么结果才叫好”。</p></div>
            <i aria-hidden="true">→</i>
            <div><b>02</b><h4>建立评测体系</h4><p>把理想态转化为完整、细致、可执行的评测标准。</p></div>
            <i aria-hidden="true">→</i>
            <div><b>03</b><h4>闭环迭代</h4><p>持续评测、归因、优化与回归验证，提高理想结果出现的概率。</p></div>
          </div>
        </article>
      </div>`;
    }
    if (projects) {
      projects.id = 'projects'; projects.classList.add('projects-section');
      projects.querySelectorAll('.project-feature').forEach((card, index) => {
        const href = index === 0 ? '/projects/zhixu/' : '/projects/deep-research/';
        const title = index === 0 ? '知序' : '深度研究智能体';
        const desc = index === 0 ? '将零散聊天与文件整理为可追溯的项目脉络。' : '把复杂研究组织成可规划、可追溯、可继续的工作流。';
        card.classList.add('project-gallery-card');
        card.dataset.project = index === 0 ? 'zhixu' : 'research';
        card.innerHTML = `<a class="project-entry-link" href="${href}" aria-label="查看${title}案例">
          <div class="project-card-visual">${projectCoverMarkup(index)}</div>
          <div class="project-glass"><div><span>0${index + 1} / AI PRODUCT</span><h3>${title}</h3><p>${desc}</p></div><b>查看案例 ↗</b></div>
        </a>`;
      });
      appendCreativeCards(projects.querySelector('.container'));
    }

    const footer = document.querySelector('.footer');
    if (footer) footer.insertAdjacentHTML('beforebegin', `<section class="contact-section" id="contact"><div class="container contact-grid"><div class="contact-orbit"><span>AVAILABLE</span><i></i></div><div><span class="kicker">05 / CONTACT</span><h2>正在寻找下一段<br>产品/AI产品实践</h2><p>目标岗位：产品经理 / AI 产品经理</p><div class="contact-actions"><a href="mailto:hujy_0525@163.com">hujy_0525@163.com ↗</a><a href="https://github.com/hujy-0525" target="_blank" rel="noreferrer">GitHub ↗</a><button type="button" data-copy="hujy_0525@163.com">复制邮箱</button></div></div></div></section>`);
  };

  function projectCoverMarkup(index) {
    return index === 0
      ? `<div class="product-window-cover cover-zhixu"><div class="product-shot-window"><div class="product-shot-bar"><i></i><i></i><i></i><span>知序 · 材料库</span></div><div class="product-shot-canvas"><img src="/assets/project-covers/zhixu-home.png" alt="知序材料库产品主页" width="2486" height="1204" loading="lazy" decoding="async"></div></div><em>COLLECT · CONNECT · GROW</em></div>`
      : `<div class="product-window-cover cover-research"><div class="product-shot-window"><div class="product-shot-bar"><i></i><i></i><i></i><span>深度研究助手 · 新建研究</span></div><div class="product-shot-canvas"><img src="/assets/project-covers/deep-research-home.png" alt="深度研究助手产品主页" width="1104" height="1152" loading="lazy" decoding="async"></div></div><em>MULTI-STEP RESEARCH AGENT</em></div>`;
  }

  function windowMarkup(kind) {
    const purple = kind === 'research' ? ' violet' : '';
    return `<div class="mini-product${purple}"><div class="mini-bar"><i></i><i></i><i></i><span>${kind === 'zhixu' ? '知序 · 项目脉络' : '研究工作台 · 证据进度'}</span></div><div class="mini-layout"><aside><b>${kind === 'zhixu' ? '讨论 07' : '任务 03 / 05'}</b><i></i><i></i><i></i></aside><div><p>${kind === 'zhixu' ? '建议先验证追问是否推进任务' : '研究问题已拆为 3 个子任务'}</p><p>${kind === 'zhixu' ? '证据状态：建议 / 待执行' : '来源 12 · 笔记 8 · 缺口 2'}</p></div></div></div>`;
  }

  function creativeCardsMarkup() {
    return `<article class="creative-card skill-collection-card"><button class="skill-card-open" type="button" data-skill-gallery aria-label="打开制作复古诗意海报图片集"></button><div class="creative-visual skill-visual"><div class="poster-stack"><img class="poster-a" src="/assets/skill-posters/thumbs/life-whale.webp" alt="玻璃鲸与花朵的生命海报缩略图" width="320" height="427" loading="lazy" decoding="async"><img class="poster-b" src="/assets/skill-posters/thumbs/goldfish-shop.webp" alt="复古金鱼铺海报缩略图" width="320" height="427" loading="lazy" decoding="async"><img class="poster-c" src="/assets/skill-posters/thumbs/garden-gate.webp" alt="古门深处花开海报缩略图" width="320" height="427" loading="lazy" decoding="async"></div><span class="poster-count">8 POSTERS / 01 SERIES</span></div><div class="creative-copy"><span>SKILL IMAGE COLLECTION</span><h3>制作复古诗意海报</h3><p>把日常照片转化为带有旧纸肌理、超大衬线字与诗意叙事的系列海报。</p><div class="skill-meta"><i></i><span>点击卡片展开 · 系列作品 8 张</span></div><button class="skill-github-link" type="button" data-placeholder="GitHub Skill 链接">GitHub · Skill 源码 <b>↗</b></button></div></article>
      <article class="creative-card ppt-design-card"><button class="ppt-card-open" type="button" data-ppt-gallery aria-label="打开单依纯主题 PPT 设计预览"></button><div class="creative-visual ppt-visual"><div class="ppt-preview-stack"><img src="/assets/ppt-shan/slide-03.jpg" alt="单依纯 PPT 第三页" width="1280" height="720" loading="lazy"><img src="/assets/ppt-shan/slide-02.jpg" alt="单依纯 PPT 第二页" width="1280" height="720" loading="lazy"><img src="/assets/ppt-shan/slide-01.jpg" alt="单依纯 PPT 封面页" width="1280" height="720" loading="lazy"></div><span class="poster-count">19 SLIDES / MOTION</span></div><div class="creative-copy"><span>PRESENTATION DESIGN · 1 DECK</span><h3>单依纯人物主题演示</h3><p>以舞台、音乐与人物成长为叙事线索，完成 19 页视觉演示设计。</p><div class="skill-meta"><i></i><span>点击卡片展开 · 7 页含动画</span></div></div></article>`;
  }

  function appendCreativeCards(container) {
    if (!container || container.querySelector('.creative-card')) return;
    container.insertAdjacentHTML('beforeend', creativeCardsMarkup());
  }

  const enhanceProjectsIndex = () => {
    if (path !== '/projects') return;
    const section = document.querySelector('main > section.section');
    if (!section) return;
    section.classList.add('projects-section', 'projects-index-section');
    section.querySelectorAll('.project-feature').forEach((card, index) => {
      const href = index === 0 ? '/projects/zhixu/' : '/projects/deep-research/';
      const title = index === 0 ? '知序' : '深度研究智能体';
      const desc = index === 0 ? '将零散聊天与文件整理为可追溯的项目脉络。' : '把复杂研究组织成可规划、可追溯、可继续的工作流。';
      card.classList.add('project-gallery-card');
      card.dataset.project = index === 0 ? 'zhixu' : 'research';
      const cover = projectCoverMarkup(index);
      card.innerHTML = `<a class="project-entry-link" href="${href}" aria-label="查看${title}案例"><div class="project-card-visual">${cover}</div><div class="project-glass"><div><span>0${index + 1} / AI PRODUCT</span><h3>${title}</h3><p>${desc}</p></div><b>查看案例 ↗</b></div></a>`;
    });
    appendCreativeCards(section.querySelector('.container'));
  };

  const rebuildNav = () => {
    const brand = document.querySelector('.brand');
    const nav = document.querySelector('.nav-links');
    if (!brand || !nav) return;
    brand.textContent = 'JIAYU / PORTFOLIO';
    if (path === '/') nav.innerHTML = `<a href="#home">首页</a><a href="#education">教育背景</a><a href="#experience">实习经历</a><a href="#projects">项目作品</a><a href="#contact">联系我</a><a class="resume" href="/assets/resume.pdf" target="_blank">简历.pdf ↗</a>`;
    else nav.innerHTML = `<a href="/#home">首页</a><a href="/#education">教育背景</a><a href="/experience/" class="${path === '/experience' ? 'active' : ''}">实习经历</a><a href="/projects/" class="${path.startsWith('/projects') ? 'active' : ''}">项目作品</a><a href="/#contact">联系我</a><a class="resume" href="/assets/resume.pdf" target="_blank">简历.pdf ↗</a>`;
  };

  const setupSectionMotion = () => {
    const targets = document.querySelectorAll('.section-head,.education-item,.editorial-item,.method-band,.method-layer,.method-transition,.project-gallery-card,.creative-card,.contact-grid,.company-heading,.experience-project,.baidu-case,.method-principle,.project-chapter .chapter-grid');
    targets.forEach((el, index) => { el.classList.add('cosmic-reveal'); el.style.setProperty('--reveal-delay', `${Math.min(index % 3, 2) * 70}ms`); });
    if (reduceMotion || !('IntersectionObserver' in window)) return targets.forEach(el => el.classList.add('is-shown'));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-shown'); observer.unobserve(entry.target); } }), { threshold: .12, rootMargin: '0px 0px -8%' });
    targets.forEach(el => observer.observe(el));
  };

  const setupActiveNav = () => {
    if (path !== '/') return;
    const sections = [...document.querySelectorAll('#home,#education,#experience,#projects,#contact')];
    const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
    const update = () => {
      let active = sections[0];
      sections.forEach(section => { if (section.getBoundingClientRect().top <= innerHeight * .38) active = section; });
      links.forEach(link => link.classList.toggle('active', link.hash === `#${active.id}`));
    };
    addEventListener('scroll', update, { passive: true }); update();
  };

  const setupTouchCards = () => document.querySelectorAll('.project-entry-link').forEach(link => link.addEventListener('click', event => {
    if (matchMedia('(hover:none)').matches && !link.classList.contains('touch-open')) { event.preventDefault(); document.querySelectorAll('.project-entry-link.touch-open').forEach(item => item.classList.remove('touch-open')); link.classList.add('touch-open'); }
    sessionStorage.setItem('portfolio-scroll', String(scrollY));
  }));

  const setupEditorialCards = () => {
    document.querySelectorAll('.editorial-item,.baidu-case,.method-principle,.decision').forEach(card => card.classList.add('journal-card'));
    document.querySelectorAll('.baidu-case,.method-principle,.decision').forEach(card => card.classList.add('journal-static'));
    document.querySelectorAll('.method-band > div,.story-block,.method-card,.data-box').forEach(card => card.classList.add('flow-border-card'));
    document.querySelectorAll('.education-item').forEach(card => card.classList.add('education-line'));
  };

  const setupGlobalGlow = () => {
    const glow = document.createElement('div');
    glow.className = 'global-pointer-glow'; glow.setAttribute('aria-hidden', 'true'); document.body.append(glow);
    if (reduceMotion || !matchMedia('(pointer:fine)').matches) return;
    let frame = 0, nextX = innerWidth * .72, nextY = innerHeight * .28;
    addEventListener('pointermove', event => {
      nextX = event.clientX; nextY = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => { glow.style.transform = `translate3d(${nextX - 260}px,${nextY - 260}px,0)`; glow.classList.add('is-active'); frame = 0; });
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => glow.classList.remove('is-active'));
  };

  const setupCampusGallery = () => {
    const triggers = [...document.querySelectorAll('.campus-trigger')]; if (!triggers.length) return;
    const names = { zju: '浙江大学', sdu: '山东大学' };
    const sduPhotos = [
      ['01-autumn-campus.jpg','校园秋日'],['02-student-union.jpg','学生会片段'],['03-ceremony.jpg','毕业典礼'],['04-graduation-portrait.jpg','毕业肖像'],
      ['05-tree-lined-road.jpg','林荫毕业照'],['06-school-gate.jpg','学院门前'],['07-friends.jpg','同窗时刻'],['08-caps.jpg','奔赴下一程']
    ];
    const zjuPhotos = [
      ['01-night-gate.jpg','夜色校门'],['02-sunflower-lawn.jpg','向日葵草坪'],['03-campus-cat.jpg','校园橘猫'],['04-lakeside-flowers.jpg','湖畔花境'],
      ['05-spring-blossom.jpg','春日花枝'],['06-fountain-blossom.jpg','樱花与喷泉'],['07-lakeside-tulips.jpg','湖畔郁金香'],['08-new-year-night.jpg','新年狂欢夜']
    ];
    let currentPhotos = sduPhotos;
    const modal = document.createElement('div'); modal.className = 'campus-modal'; modal.hidden = true;
    modal.innerHTML = `<div class="campus-modal-backdrop" data-close-campus></div><section class="campus-modal-panel" role="dialog" aria-modal="true" aria-labelledby="campus-modal-title"><header><div><span>CAMPUS MEMORY / FILM</span><div class="campus-title-row"><h2 id="campus-modal-title"></h2><button class="campus-skill-copy" type="button" data-copy-skill="https://github.com/hujy-0525/skill/tree/main/campus-memory-film-gallery">复制 Skill 链接</button></div><p class="campus-modal-note"></p></div><button class="campus-close" type="button" data-close-campus aria-label="关闭校园图片预览"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></header><div class="campus-film-stage"><div class="campus-film-track"></div></div><footer class="campus-film-status" aria-live="polite"><span></span><b></b><small>鼠标控制方向与速度 · 点击照片放大</small></footer><div class="campus-photo-focus" hidden><button class="campus-focus-backdrop" type="button" aria-label="退出照片放大"></button><figure class="campus-focus-film"><i class="film-perf top"></i><span class="film-image"><img alt=""></span><i class="film-perf bottom"></i><figcaption></figcaption></figure></div></section>`;
    document.body.append(modal); let opener = null, raf = 0, travel = 0, origin = 0, cycleWidth = 1, lastTime = 0, pointerActive = false, pointerBias = 0, focused = false;
    const track = modal.querySelector('.campus-film-track'), stage = modal.querySelector('.campus-film-stage'), statusNum = modal.querySelector('.campus-film-status span'), statusText = modal.querySelector('.campus-film-status b'), focusView = modal.querySelector('.campus-photo-focus'), focusImage = focusView.querySelector('img'), focusCaption = focusView.querySelector('figcaption');
    const loop = time => {
      if(modal.hidden) return;
      if(!lastTime) lastTime=time;
      const delta=Math.min(32,time-lastTime); lastTime=time;
      const velocity=pointerActive?(Math.abs(pointerBias)<.07?0:Math.sign(pointerBias)*Math.pow(Math.abs(pointerBias),1.55)*.19):.038;
      if(!reduceMotion && !focused && cycleWidth>1) travel=(travel+delta*velocity+cycleWidth)%cycleWidth;
      track.style.transform=`translate3d(${origin-travel}px,-50%,0)`;
      const first=track.querySelector('.campus-film-frame'); const step=first?.offsetWidth||1; const index=Math.floor((travel+step*.5)/step)%currentPhotos.length;
      statusNum.textContent=`${String(index+1).padStart(2,'0')} / ${String(currentPhotos.length).padStart(2,'0')}`; statusText.textContent=currentPhotos[index]?.[1]||'校园片段';
      raf=requestAnimationFrame(loop);
    };
    const hideFocus=()=>{if(!focused)return false;focused=false;focusView.classList.remove('is-open');setTimeout(()=>focusView.hidden=true,reduceMotion?0:230);return true};
    const showFocus=card=>{const img=card.querySelector('img');if(!img)return;focused=true;focusImage.src=img.currentSrc||img.src;focusImage.alt=img.alt;focusCaption.textContent=card.dataset.title||'';const sizeFocus=()=>{const ratio=(focusImage.naturalWidth||1)/(focusImage.naturalHeight||1);const maxW=Math.max(220,innerWidth*.88-48),maxH=Math.max(260,innerHeight*.78-92);let width=maxW,height=width/ratio;if(height>maxH){height=maxH;width=height*ratio}focusView.querySelector('.campus-focus-film').style.cssText=`--focus-w:${width}px;--focus-h:${height}px`};if(focusImage.complete&&focusImage.naturalWidth)sizeFocus();else focusImage.onload=sizeFocus;focusView.hidden=false;requestAnimationFrame(()=>focusView.classList.add('is-open'))};
    const close = () => { if (modal.hidden) return; if(hideFocus())return; cancelAnimationFrame(raf); modal.classList.remove('film-ready','is-open'); setTimeout(() => { modal.hidden = true; document.body.classList.remove('modal-open'); opener?.focus(); }, reduceMotion ? 0 : 300); };
    const open = trigger => {
      opener = trigger; const key = trigger.dataset.campus; const title = names[key];
      const photos = key === 'sdu' ? sduPhotos : zjuPhotos; currentPhotos=photos;
      modal.classList.toggle('is-sdu',key==='sdu'); modal.classList.toggle('is-zju',key==='zju'); modal.querySelector('#campus-modal-title').textContent = `${title} · 校园片段`;
      modal.querySelector('.campus-modal-note').textContent = key === 'sdu' ? '一卷关于校园、同窗与毕业的记忆胶片。' : '一卷关于花木、湖畔与校园日常的记忆胶片。';
      const reel = [...photos,...photos];
      track.innerHTML = reel.map(([file,label],index)=>`<figure class="campus-film-frame" data-photo="${index%photos.length+1}" data-title="${label}" ${index>=photos.length?'aria-hidden="true"':''}><i class="film-perf top"></i><span class="film-image"><img src="/assets/campus-${key}/${file}" alt="${index<photos.length?`${title} · ${label}`:''}" loading="${index<4?'eager':'lazy'}" decoding="async"></span><i class="film-perf bottom"></i><small>${String(index%photos.length+1).padStart(2,'0')} · ${key.toUpperCase()}</small></figure>`).join('');
      travel=0;lastTime=0;pointerActive=false;pointerBias=0;focused=false;focusView.hidden=true;modal.hidden=false;document.body.classList.add('modal-open');requestAnimationFrame(()=>{const first=track.querySelector('.campus-film-frame');origin=innerWidth/2-(first?.offsetWidth||0)/2;cycleWidth=track.scrollWidth/2;track.style.transform=`translate3d(${origin}px,-50%,0)`;modal.classList.add('is-open');setTimeout(()=>modal.classList.add('film-ready'),reduceMotion?0:120);modal.querySelector('.campus-close').focus();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)});
    };
    triggers.forEach(trigger => trigger.addEventListener('click', () => open(trigger)));
    stage.addEventListener('pointerenter',()=>pointerActive=true);stage.addEventListener('pointermove',event=>{if(event.pointerType!=='touch')pointerBias=Math.max(-1,Math.min(1,(event.clientX/innerWidth-.5)*2))});stage.addEventListener('pointerleave',()=>{pointerActive=false;pointerBias=0});
    modal.addEventListener('click', event => { const copy=event.target.closest('[data-copy-skill]');if(copy){navigator.clipboard?.writeText(copy.dataset.copySkill).then(()=>{copy.textContent='链接已复制';setTimeout(()=>copy.textContent='复制 Skill 链接',1600)});return}if(event.target.closest('[data-close-campus]'))return close();if(event.target.closest('.campus-focus-backdrop,.campus-focus-film'))return hideFocus();const card=event.target.closest('.campus-film-frame');if(card)showFocus(card); });
    addEventListener('keydown', event => { if (!modal.hidden && event.key === 'Escape') {if(!hideFocus())close()} });
  };

  const setupPlaceholderNotices = () => {
    const notice = document.createElement('div'); notice.className = 'asset-notice'; notice.setAttribute('role','status'); notice.setAttribute('aria-live','polite'); document.body.append(notice);
    document.querySelectorAll('[data-placeholder]').forEach(button => button.addEventListener('click', () => { notice.textContent = `${button.dataset.placeholder}素材待上传，当前展示为版式占位。`; notice.classList.add('is-visible'); clearTimeout(notice._timer); notice._timer = setTimeout(() => notice.classList.remove('is-visible'), 2600); }));
  };

  const setupSkillGallery = () => {
    const openers = [...document.querySelectorAll('[data-skill-gallery]')]; if (!openers.length) return;
    const posters = [
      ['life-whale.webp','玻璃鲸与花朵的生命海报'],['goldfish-shop.webp','复古金鱼铺海报'],['garden-gate.webp','古门深处花开'],['sail-lake.webp','湖水浸入 SAIL 的诗意海报'],
      ['petal-bloom.webp','花瓣脚下，季节轻行'],['warm-stone-city.webp','街灯旁的暖石之城'],['orange-cat-sun.webp','橘猫与枝叶环绕的 SUN 海报'],['far-shore.webp','远岸微光与红亭']
    ];
    const modal = document.createElement('div'); modal.className = `skill-gallery-modal${reduceMotion ? ' reduced-gallery' : ''}`; modal.hidden = true;
    modal.innerHTML = `<div class="skill-gallery-backdrop" data-close-skill></div><section class="skill-gallery-panel" role="dialog" aria-modal="true" aria-labelledby="skill-gallery-title"><h2 class="sr-only" id="skill-gallery-title">制作复古诗意海报图片集</h2><button class="skill-gallery-close" type="button" data-close-skill aria-label="关闭图片集"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button><div class="skill-ring-shell"><div class="skill-ring-scene" aria-label="复古诗意海报环形展廊"><div class="skill-ring-track"></div></div></div><div class="skill-gallery-caption" aria-live="polite"><span></span><b></b><small>移动鼠标控制方向 · 点击中央海报放大</small></div><div class="poster-focus" hidden><button class="poster-focus-back" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg><span>返回环形展廊</span></button><figure><img alt="" width="1086" height="1448"><figcaption></figcaption></figure></div></section>`;
    document.body.append(modal);
    const track = modal.querySelector('.skill-ring-track'), scene = modal.querySelector('.skill-ring-scene'), captionCount = modal.querySelector('.skill-gallery-caption span'), captionTitle = modal.querySelector('.skill-gallery-caption b'), captionHint = modal.querySelector('.skill-gallery-caption small'), focusView = modal.querySelector('.poster-focus'), focusImage = focusView.querySelector('img'), focusCaption = focusView.querySelector('figcaption');
    track.innerHTML = posters.map((poster,i) => `<button class="ring-card" type="button" data-poster-index="${i}" style="--i:${i};--angle:${i * 45}deg" aria-label="放大查看${poster[1]}"><img class="ring-front" src="/assets/skill-posters/thumbs/${poster[0]}" alt="${poster[1]}" width="320" height="427" loading="lazy" decoding="async"><img class="ring-back" src="/assets/skill-posters/thumbs/${poster[0]}" alt="" width="320" height="427" loading="lazy" decoding="async"><span>${String(i + 1).padStart(2,'0')}</span></button>`).join('');
    const cards = [...track.querySelectorAll('.ring-card')]; let index = 0, rotation = 0, pointerBias = 0, speedScale = 1, opener = null, closeTimer = 0, dragging = false, moved = false, dragX = 0, dragRotation = 0, raf = 0;
    const normalize = value => ((value + 180) % 360 + 360) % 360 - 180;
    const update = (animate = true) => {
      if (!reduceMotion) track.style.transition = animate ? 'transform .72s cubic-bezier(.2,.8,.2,1)' : 'none';
      track.style.transform = reduceMotion ? 'none' : `rotateY(${rotation}deg)`;
      let closest = 0, distance = Infinity;
      cards.forEach((card,i) => { const relative = normalize(i * 45 + rotation); const current = Math.abs(relative); if(current < distance){ distance = current; closest = i; } const facing = Math.max(.38,1-current/210); card.style.setProperty('--visibility',facing.toFixed(2)); card.style.setProperty('--softness',`${((1-facing)*1.35).toFixed(2)}px`); card.style.setProperty('--card-scale',(0.84 + facing * .16).toFixed(3)); card.style.zIndex=String(100-Math.round(current)); });
      index = closest; cards.forEach((card,i) => { const active=i===index; card.classList.toggle('is-current',active); card.setAttribute('aria-current',active?'true':'false'); card.tabIndex=active?0:-1; });
      captionCount.textContent = `${String(index + 1).padStart(2,'0')} / ${String(posters.length).padStart(2,'0')}`; captionTitle.textContent = posters[index][1];
      if (reduceMotion) cards[index]?.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});
    };
    const select = (next, animate = true) => { index=(next+posters.length)%posters.length; rotation=-index*45; update(animate); };
    const showFocus = target => { index=(target??index+posters.length)%posters.length; rotation=-index*45; update(true); const poster=posters[index]; focusImage.src=`/assets/skill-posters/${poster[0]}`; focusImage.alt=poster[1]; focusCaption.textContent=poster[1]; focusView.hidden=false; requestAnimationFrame(()=>focusView.classList.add('is-open')); focusView.querySelector('.poster-focus-back').focus(); };
    const hideFocus = () => { if(focusView.hidden) return false; focusView.classList.remove('is-open'); setTimeout(()=>{ focusView.hidden=true; cards[index]?.focus(); },reduceMotion?0:220); return true; };
    const close = () => { if(modal.hidden) return; if(hideFocus()) return; modal.classList.remove('ring-ready'); modal.classList.remove('is-open'); clearTimeout(closeTimer); cancelAnimationFrame(raf); closeTimer=setTimeout(()=>{ modal.hidden=true; document.body.classList.remove('modal-open'); opener?.focus(); },reduceMotion?0:300); };
    const updateHint = () => captionHint.textContent=`鼠标离中心越远转动越快 · 滚轮调速 ×${speedScale.toFixed(1)}`;
    const open = button => { opener=button; index=0; rotation=0; pointerBias=0; speedScale=1; updateHint(); modal.hidden=false; document.body.classList.add('modal-open'); update(false); requestAnimationFrame(()=>{ modal.classList.add('is-open'); setTimeout(()=>modal.classList.add('ring-ready'),reduceMotion?0:120); modal.querySelector('.skill-gallery-close').focus(); loop(); }); };
    const loop = () => { if(modal.hidden) return; if(!reduceMotion&&!dragging&&!focusView.classList.contains('is-open')&&Math.abs(pointerBias)>.035){ const velocity=Math.sign(pointerBias)*Math.pow(Math.abs(pointerBias),1.65)*1.55*speedScale; rotation-=velocity; update(false); } raf=requestAnimationFrame(loop); };
    const snap = () => select(Math.round(-rotation/45),true);
    openers.forEach(button=>button.addEventListener('click',()=>open(button)));
    modal.addEventListener('click',event=>{ if(event.target.closest('[data-close-skill]')) return close(); if(event.target.closest('.poster-focus-back')) return hideFocus(); const card=event.target.closest('.ring-card'); if(card&&!moved) showFocus(Number(card.dataset.posterIndex)); });
    modal.addEventListener('pointermove',event=>{ if(reduceMotion||event.pointerType==='touch'||dragging) return; pointerBias=Math.max(-1,Math.min(1,(event.clientX/innerWidth-.5)*2)); });
    modal.addEventListener('pointerleave',()=>pointerBias=0);
    scene.addEventListener('wheel',event=>{ if(reduceMotion) return; event.preventDefault(); speedScale=Math.max(.4,Math.min(2.6,speedScale+(event.deltaY>0?.18:-.18))); updateHint(); },{passive:false});
    scene.addEventListener('pointerdown',event=>{ if(reduceMotion) return; dragging=true; moved=false; dragX=event.clientX; dragRotation=rotation; scene.setPointerCapture(event.pointerId); track.style.transition='none'; });
    scene.addEventListener('pointermove',event=>{ if(!dragging) return; const delta=event.clientX-dragX; if(Math.abs(delta)>5) moved=true; rotation=dragRotation+delta*.24; update(false); });
    const endDrag = event=>{ if(!dragging) return; dragging=false; scene.releasePointerCapture?.(event.pointerId); snap(); setTimeout(()=>moved=false,0); }; scene.addEventListener('pointerup',endDrag); scene.addEventListener('pointercancel',endDrag);
    addEventListener('keydown',event=>{ if(modal.hidden) return; if(event.key==='Escape'){ event.preventDefault(); if(!hideFocus()) close(); } if(focusView.hidden&&event.key==='ArrowLeft'){event.preventDefault();select(index-1)} if(focusView.hidden&&event.key==='ArrowRight'){event.preventDefault();select(index+1)} if(event.key==='Tab'){ const focusable=[...modal.querySelectorAll('button:not([hidden])')].filter(el=>el.offsetParent!==null); const first=focusable[0],last=focusable[focusable.length-1]; if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()} } });
  };

  const setupPptGallery = () => {
    const openers=[...document.querySelectorAll('[data-ppt-gallery]')]; if(!openers.length) return;
    const motionSlides=new Set([1,9,10,11,12,13,14]), videoSlides=new Set([1,11,13]);
    const chapterFor=n=>n===1?'封面':n<=6?'热门作品':n<=17?'人物与舞台':n===18?'荣誉':'结尾';
    const modal=document.createElement('div'); modal.className=`ppt-gallery-modal${reduceMotion?' reduced-ppt-gallery':''}`; modal.hidden=true;
    modal.innerHTML=`<div class="ppt-gallery-backdrop" data-close-ppt></div><section class="ppt-gallery-panel" role="dialog" aria-modal="true" aria-labelledby="ppt-gallery-title"><div class="ppt-gallery-heading"><span>PRESENTATION DESIGN / 19 SLIDES</span><h2 id="ppt-gallery-title">单依纯人物主题演示</h2></div><button class="ppt-gallery-close" type="button" data-close-ppt aria-label="关闭 PPT 预览"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button><div class="ppt-flow-scene"><div class="ppt-flow-track"></div></div><div class="ppt-gallery-status" aria-live="polite"><span></span><b></b><small>悬停向上抽出 · 点击完整展示</small></div></section>`;
    document.body.append(modal);
    const track=modal.querySelector('.ppt-flow-track'),scene=modal.querySelector('.ppt-flow-scene'),statusNum=modal.querySelector('.ppt-gallery-status span'),statusChapter=modal.querySelector('.ppt-gallery-status b');
    track.innerHTML=Array.from({length:19},(_,i)=>{const n=i+1;return `<button class="ppt-flow-card${motionSlides.has(n)?' has-motion':''}" type="button" data-slide="${n}" style="--i:${i}" aria-label="第 ${n} 页${motionSlides.has(n)?'，含动画':''}"><img src="/assets/ppt-shan/slide-${String(n).padStart(2,'0')}.jpg" alt="单依纯主题演示第 ${n} 页" width="1280" height="720" loading="lazy" decoding="async">${motionSlides.has(n)?'<span class="ppt-motion-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6v12l10-6z"/></svg> MOTION</span>':''}</button>`}).join('');
    const cards=[...track.querySelectorAll('.ppt-flow-card')]; let position=0,target=0,active=-1,pointerBias=0,hovered=-1,opener=null,raf=0,closeTimer=0,lastRead=-1;
    const clamp=v=>Math.max(0,Math.min(18,v));
    const stopMotion=except=>cards.forEach((card,i)=>{if(i===except)return;card.classList.remove('demo-playing');const v=card.querySelector('video');if(v){v.pause();v.currentTime=0;v.classList.remove('is-playing')}});
    const playMotion=i=>{stopMotion(i);const n=i+1;if(!motionSlides.has(n)||reduceMotion)return;const card=cards[i];card.classList.remove('demo-playing');void card.offsetWidth;card.classList.add('demo-playing');if(!videoSlides.has(n))return;let video=card.querySelector('video');if(!video){video=document.createElement('video');video.muted=true;video.playsInline=true;video.preload='metadata';video.src=`/assets/ppt-shan/motion/slide-${String(n).padStart(2,'0')}.mp4`;card.append(video)}video.currentTime=0;video.play().then(()=>video.classList.add('is-playing')).catch(()=>{});};
    const render=(force=false)=>{const readIndex=active>=0?active:(hovered>=0?hovered:Math.round(position));modal.classList.toggle('is-gliding',active<0&&hovered<0);cards.forEach((card,i)=>{const rel=i-position,dist=Math.abs(rel),isActive=i===active,isHovered=i===hovered&&active<0;const gap=innerWidth<700?58:92,x=isActive?0:rel*gap,y=isHovered?-64:0,z=isActive?250:(isHovered?105:-Math.min(dist,8)*12),scale=isActive?1.2:(isHovered?1:.9);card.style.transform=`translate3d(calc(-50% + ${x}px),calc(-50% + ${y}px),${z}px) rotateY(${isActive?0:-28}deg) scale(${scale})`;card.style.opacity=String(isActive?1:Math.max(.46,.96-dist*.035));card.style.zIndex=String(isActive?400:(isHovered?300:80+i));if(force||card.classList.contains('is-active')!==isActive){card.classList.toggle('is-active',isActive);card.setAttribute('aria-current',isActive?'true':'false')}if(force||card.classList.contains('is-hovered')!==isHovered)card.classList.toggle('is-hovered',isHovered);if(force||lastRead!==readIndex)card.tabIndex=isActive||(!isActive&&i===readIndex)?0:-1});if(force||lastRead!==readIndex){statusNum.textContent=`${String(readIndex+1).padStart(2,'0')} / 19`;statusChapter.textContent=chapterFor(readIndex+1);lastRead=readIndex}};
    const activate=i=>{const next=Math.round(clamp(i));if(active===next){active=-1;target=next;position=next;stopMotion(-1);render(true);return}active=next;target=active;position+=(target-position)*.35;hovered=-1;render(true);playMotion(active)};
    const loop=()=>{if(modal.hidden)return;if(active<0&&hovered<0&&!reduceMotion&&Math.abs(pointerBias)>.04)target=clamp(target+Math.sign(pointerBias)*Math.pow(Math.abs(pointerBias),1.5)*.06);const next=position+(target-position)*.16;if(Math.abs(next-position)>.0005){position=next;render()}raf=requestAnimationFrame(loop)};
    const open=button=>{opener=button;position=0;target=0;active=-1;pointerBias=0;hovered=-1;lastRead=-1;modal.hidden=false;document.body.classList.add('modal-open');render(true);requestAnimationFrame(()=>{modal.classList.add('is-open');setTimeout(()=>modal.classList.add('flow-ready'),reduceMotion?0:120);modal.querySelector('.ppt-gallery-close').focus();loop()})};
    const close=()=>{if(modal.hidden)return;stopMotion(-1);cancelAnimationFrame(raf);modal.classList.remove('flow-ready','is-open');clearTimeout(closeTimer);closeTimer=setTimeout(()=>{modal.hidden=true;document.body.classList.remove('modal-open');opener?.focus()},reduceMotion?0:280)};
    openers.forEach(button=>button.addEventListener('click',()=>open(button)));
    modal.addEventListener('click',event=>{if(event.target.closest('[data-close-ppt]'))return close();const card=event.target.closest('.ppt-flow-card');if(card)activate(Number(card.dataset.slide)-1)});
    modal.addEventListener('pointermove',event=>{if(reduceMotion||event.pointerType==='touch')return;pointerBias=Math.max(-1,Math.min(1,(event.clientX/innerWidth-.5)*2))});modal.addEventListener('pointerleave',()=>pointerBias=0);
    cards.forEach((card,i)=>{card.addEventListener('pointerenter',event=>{if(event.pointerType==='touch'||active>=0)return;hovered=i;render(true);if(motionSlides.has(i+1))playMotion(i)});card.addEventListener('pointerleave',()=>{if(active>=0)return;hovered=-1;stopMotion(-1);render(true)})});
    scene.addEventListener('wheel',event=>{if(active>=0)return;event.preventDefault();hovered=-1;target=clamp(target+(event.deltaY>0?1:-1))},{passive:false});
    let dragX=0,dragTarget=0,dragging=false;scene.addEventListener('pointerdown',event=>{if(event.pointerType!=='touch')return;dragging=true;dragX=event.clientX;dragTarget=target;scene.setPointerCapture(event.pointerId)});scene.addEventListener('pointermove',event=>{if(!dragging)return;target=clamp(dragTarget-(event.clientX-dragX)/150)});scene.addEventListener('pointerup',event=>{if(!dragging)return;dragging=false;scene.releasePointerCapture?.(event.pointerId);activate(Math.round(target))});
    addEventListener('keydown',event=>{if(modal.hidden)return;if(event.key==='Escape')close();if(event.key==='ArrowLeft'){event.preventDefault();if(active>=0)activate(active-1);else target=clamp(target-1)}if(event.key==='ArrowRight'){event.preventDefault();if(active>=0)activate(active+1);else target=clamp(target+1)}if(event.key==='Enter'&&active<0){event.preventDefault();activate(Math.round(target))}if(event.key==='Tab'){const focusable=[...modal.querySelectorAll('button')].filter(el=>el.offsetParent!==null);const first=focusable[0],last=focusable[focusable.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}}});
  };

  const setupDetailTransition = () => {
    if (path === '/projects/zhixu' || path === '/projects/deep-research') document.querySelector('.project-hero')?.classList.add(path.includes('zhixu') ? 'transition-zhixu' : 'transition-research');
    if (path === '/projects') { const saved = sessionStorage.getItem('portfolio-scroll'); if (saved) requestAnimationFrame(() => scrollTo(0, Number(saved))); }
  };

  if (path === '/') enhanceHome();
  enhanceProjectsIndex();
  rebuildNav();
  document.body.classList.add('cosmic-ready');
  document.querySelectorAll('.section-orbit').forEach(el => el.remove());
  const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (textWalker.nextNode()) {
    textWalker.currentNode.nodeValue = textWalker.currentNode.nodeValue.replaceAll('精选实习', '实习经历').replaceAll('AI 助手 · 健康意图与服务推荐', '文心 AI 助手 · 健康意图与服务推荐').replaceAll('AI 助手 · 健康意图识别与服务推荐优化', '文心 AI 助手 · 健康意图识别与服务推荐优化');
  }
  setupSectionMotion(); setupActiveNav(); setupTouchCards(); setupEditorialCards(); setupGlobalGlow(); setupCampusGallery(); setupPlaceholderNotices(); setupSkillGallery(); setupPptGallery(); setupDetailTransition();
  document.addEventListener('click', event => { const button = event.target.closest('[data-copy]'); if (button) navigator.clipboard?.writeText(button.dataset.copy).then(() => { button.textContent = '已复制'; setTimeout(() => button.textContent = '复制邮箱', 1600); }); });
})();
