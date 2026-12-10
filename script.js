const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded','false');
}));

const projectDetails = {
  swach: {title:'Swach Vision AI', description:'An AI-based road-divider cleaning system designed to detect dirt on dividers and support automated cleaning operations. The documented work includes preparing an annotated dataset of 582 images in YOLO format, using Python and OpenCV for image processing, and designing a vision pipeline around Raspberry Pi 5 with planned integration to an STM32 robot controller and IoT monitoring.', tools:['Python','OpenCV','YOLOv8n','CVAT','Raspberry Pi 5','STM32','MQTT / REST']},
  emotion: {title:'Emotion-Based Task Optimizer', description:'An emotion-aware system concept that analyzes user emotional signals and recommends suitable tasks and personalized schedules. The project explores emotion-based task prioritization to support productivity and stress-aware planning.', tools:['AI / ML','Emotion Signals','Task Prioritization','Personalization']},
  twitter: {title:'Twitter Scraper / Analysis Agent', description:'An automated workflow built to collect, process and analyze Twitter/X data for extracting meaningful insights. The work applies data processing and analysis techniques to organize collected information and support insight generation.', tools:['Python','Data Collection','Data Processing','AI']},
  tourist: {title:'AI Tourist Assistant', description:'An AI-based platform concept with personalized travel recommendations and automated visitor assistance.', tools:['Artificial Intelligence','Recommendations','Personalization','Automation']},
  fertilizer: {title:'AI-Driven Fertilizer Optimization', description:'A predictive machine learning model exploring fertilizer recommendations based on agricultural input data, applying machine learning to a practical decision-support problem.', tools:['Machine Learning','Prediction','Agricultural Data','Decision Support']}
};
const dialog = document.querySelector('.project-dialog');
const closeDialog = document.querySelector('.dialog-close');
document.querySelectorAll('.project-card').forEach(card => {
  card.setAttribute('tabindex','0');
  card.setAttribute('role','button');
  card.setAttribute('aria-label',`Open details for ${projectDetails[card.dataset.project].title}`);
  const open = () => {
    const item = projectDetails[card.dataset.project];
    document.querySelector('#dialog-title').textContent = item.title;
    document.querySelector('.dialog-description').textContent = item.description;
    document.querySelector('.dialog-tools').innerHTML = item.tools.map(tool => `<span>${tool}</span>`).join('');
    dialog.showModal();
  };
  card.addEventListener('click', open);
  card.addEventListener('keydown', event => { if(event.key === 'Enter' || event.key === ' '){event.preventDefault();open();} });
});
closeDialog.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if(event.target === dialog) dialog.close(); });

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);} });
},{threshold:.12});
document.querySelectorAll('.project-card,.timeline-item,.stat,.intro-main,.stack-node').forEach(el => observer.observe(el));
