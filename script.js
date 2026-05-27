const canvas = document.getElementById('field');
const ctx = canvas.getContext('2d');
let points = [];

function resize() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
  canvas.style.width = window.innerWidth + 'px';
  canvas.style.height = window.innerHeight + 'px';
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  const count = Math.max(36, Math.floor(window.innerWidth / 28));
  points = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - .5) * .32,
    vy: (Math.random() - .5) * .32,
    r: Math.random() * 1.7 + .5
  }));
}

function draw() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (const p of points) {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < -20) p.x = window.innerWidth + 20;
    if (p.x > window.innerWidth + 20) p.x = -20;
    if (p.y < -20) p.y = window.innerHeight + 20;
    if (p.y > window.innerHeight + 20) p.y = -20;
  }
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const a = points[i], b = points[j];
      const dx = a.x - b.x, dy = a.y - b.y;
      const d = Math.hypot(dx, dy);
      if (d < 145) {
        ctx.strokeStyle = `rgba(84, 213, 195, ${0.15 * (1 - d / 145)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }
  for (const p of points) {
    ctx.fillStyle = 'rgba(240, 179, 95, .75)';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(draw);
}

const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  }
}, { threshold: .12 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
window.addEventListener('resize', resize);
resize();
draw();
const zhToEn = {
  "科研": "Research",
  "工程": "Engineering",
  "荣誉": "Honors",
  "规划": "Vision",
  "联系": "Contact",
  "郭晨恩": "Chenen Guo",
  "电子信息科学与技术本科生，关注具身智能中的高效感知、机器人决策、类脑计算与真实系统落地。": "Undergraduate student in Electronic Information Science and Technology, focused on efficient perception, robotic decision-making, brain-inspired computing, and real-world intelligent systems.",
  "查看研究项目": "View Research",
  "从硬件闭环走向具身智能决策": "From Hardware Closed Loops to Embodied Intelligence",
  "我的训练路径横跨信号处理、嵌入式控制、机器人平台与生成式策略学习。早期项目聚焦真实硬件系统闭环，随后逐步转向机器人操作、3D-aware 视觉表征、自适应视觉-动作生成与空地协同感知。": "My training spans signal processing, embedded control, robotic platforms, and generative policy learning. I started from real hardware system loops and gradually moved toward robotic manipulation, 3D-aware visual representations, adaptive vision-action generation, and air-ground cooperative perception.",
  "经历概览": "Experience Overview",
  "Poster 论文参与": "Poster paper contributor",
  "第一作者投稿工作": "First-author submission",
  "类脑算法与忆阻器部署": "SNN algorithms and memristor deployment",
  "国奖": "National Award",
  "全国大学生光电设计竞赛": "National Undergraduate Optoelectronic Design Contest",
  "科研实践": "Research Practice",
  "围绕“感知如何更稳、决策如何更快、系统如何真实落地”组织研究问题。": "I frame research around three questions: how perception becomes more robust, how decision-making becomes more efficient, and how intelligent systems can be validated in the real world.",
  "Dual-Ada-VLA：时空双自适应视觉运动策略": "Dual-Ada-VLA: Spatio-Temporal Dual-Adaptive Vision-Action Policy",
  "面向机器人操作中的效率与精度权衡，联合建模执行速度与认知分辨率：简单片段快速生成，复杂接触精细决策。": "Dual-Ada-VLA addresses the efficiency-accuracy tradeoff in robotic manipulation by jointly modeling execution speed and cognitive resolution: simple segments are generated quickly, while contact-rich segments receive finer decisions.",
  "基于 DCT 的时空解耦，多频带表征与可变频率生成。": "DCT-based spatio-temporal decoupling with multi-band representations and variable-frequency generation.",
  "构建 VQ-VAE 动作 tokenization，将连续轨迹压缩为离散序列。": "VQ-VAE action tokenization that compresses continuous trajectories into discrete sequences.",
  "设计 Transformer-based VLA 策略网络，支持跨模态条件生成与变长决策。": "A Transformer-based VLA policy network for cross-modal conditional generation and variable-length decisions.",
  "策略动态展示": "Policy Motion Demo",
  "原始 roll-out": "Original roll-out",
  "自适应速度与频域": "Adaptive speed and frequency",
  "DiffuView：Multi-View Diffusion Pretraining": "DiffuView: Multi-View Diffusion Pretraining",
  "参与分析多视角扩散预训练框架，通过源视角生成目标视角，引导模型学习跨视角一致的 3D-aware 表征，并迁移到机器人模仿学习策略。": "Contributed to the analysis of a multi-view diffusion pretraining framework that generates target views from source views, encouraging cross-view consistent 3D-aware representations for robotic imitation learning.",
  "面向人机交互的类脑算法及硬件实现": "Brain-Inspired Algorithms and Hardware for Human-Robot Interaction",
  "从肌电信号采集、SNN 时序建模、忆阻器低功耗推理到机器人实时控制，完成软硬件协同闭环验证。": "Built a software-hardware closed loop from EMG signal acquisition and SNN temporal modeling to low-power memristor inference and real-time robot control.",
  "空地协同空间检索增强自动驾驶": "Air-Ground Spatial Retrieval-Augmented Autonomous Driving",
  "以无人机实时鸟瞰观测作为动态空间记忆，增强车端 BEV 感知与闭环决策，缓解遮挡与地图先验失效问题。": "Uses real-time UAV bird's-eye observations as dynamic spatial memory to enhance vehicle-side BEV perception and closed-loop decision-making under occlusion and stale map priors.",
  "工程与竞赛": "Engineering and Competitions",
  "真实系统里的约束塑造了我的研究习惯：先打通闭环，再讨论优雅。": "Real system constraints shaped my research habit: close the loop first, then optimize the elegance of the method.",
  "全国大学生光电设计竞赛：激光对抗小车系统": "National Optoelectronic Design Contest: Laser Combat Vehicle System",
  "负责感知、识别、运动控制与激光对准的一体化实现，完成动态对抗环境下的系统集成与稳定性优化。": "Implemented perception, recognition, motion control, and laser alignment as an integrated system, then optimized stability in a dynamic adversarial setting.",
  "TI 杯全国大学生电子设计竞赛：信号识别与模型控制": "TI Cup National Undergraduate Electronics Design Contest: Signal Recognition and Model Control",
  "作为队长统筹方案设计、软硬件联调和数据处理，完成从激励输入、响应采集、参数估计到目标输出的完整闭环。": "Led system design, hardware-software debugging, and data processing, completing a full loop from excitation input and response acquisition to parameter estimation and target output.",
  "技能栈": "Technical Skills",
  "荣誉奖项": "Honors",
  "全国三等奖，东部赛区一等奖": "National Third Prize, Eastern Region First Prize",
  "全国大学生电子设计竞赛": "National Undergraduate Electronics Design Contest",
  "上海赛区二等奖": "Shanghai Division Second Prize",
  "全国大学生数学建模竞赛": "Contemporary Undergraduate Mathematical Contest in Modeling",
  "复旦大学电子设计竞赛": "Fudan University Electronic Design Contest",
  "一等奖": "First Prize",
  "复旦大学优秀共青团员": "Outstanding Communist Youth League Member, Fudan University",
  "未来信息创新学院社会工作单项奖": "Social Work Award, College of Future Information Innovation",
  "面向具身智能的高效感知与决策": "Efficient Perception and Decision-Making for Embodied Intelligence",
  "我希望继续在智能感知、自适应决策与具身智能方向深入科研，把算法问题放回真实系统中验证，做出具有实际价值、可复现、可落地的智能系统。": "I aim to continue research in intelligent perception, adaptive decision-making, and embodied intelligence, validating algorithmic ideas in real systems and building reproducible, deployable intelligent systems with practical value.",
  "兴趣驱动": "Curiosity-driven",
  "工程扎实": "Engineering-grounded",
  "持续学习": "Continuous learning",
  "原创": "Originality",
  "有用": "Useful",
  "郭晨恩 · Fudan University · Robotic Learning & Intelligent Systems": "Chenen Guo · Fudan University · Robotic Learning & Intelligent Systems"
};

const enToZh = Object.fromEntries(Object.entries(zhToEn).map(([zh, en]) => [en, zh]));
const titles = {
  zh: "郭晨恩 | 机器人学习与智能系统",
  en: "Chenen Guo | Robotic Learning and Intelligent Systems"
};
const descriptions = {
  zh: "郭晨恩的个人主页：机器人学习、3D视觉、类脑计算、空地协同自动驾驶与真实系统实践。",
  en: "Personal homepage of Chenen Guo: robotic learning, 3D vision, brain-inspired computing, air-ground autonomous driving, and real-world intelligent systems."
};

function switchText(lang) {
  const map = lang === "en" ? zhToEn : enToZh;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || ["SCRIPT", "STYLE", "CANVAS"].includes(parent.tagName)) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    const trimmed = node.nodeValue.trim();
    if (map[trimmed]) {
      node.nodeValue = node.nodeValue.replace(trimmed, map[trimmed]);
    }
  }
}

function getSavedLanguage() {
  try {
    return localStorage.getItem("site-language");
  } catch {
    return null;
  }
}

function saveLanguage(lang) {
  try {
    localStorage.setItem("site-language", lang);
  } catch {
    return;
  }
}

function setLanguage(lang) {
  const toggle = document.getElementById("langToggle");
  document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  document.title = titles[lang];
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", descriptions[lang]);
  switchText(lang);
  if (toggle) {
    toggle.setAttribute("aria-pressed", String(lang === "en"));
    toggle.querySelectorAll("span").forEach((span) => {
      span.classList.toggle("active", (lang === "zh" && span.textContent === "中") || (lang === "en" && span.textContent === "EN"));
    });
  }
  saveLanguage(lang);
}

document.getElementById("langToggle")?.addEventListener("click", () => {
  const next = document.documentElement.lang === "en" ? "zh" : "en";
  setLanguage(next);
});

setLanguage(getSavedLanguage() === "en" ? "en" : "zh");
