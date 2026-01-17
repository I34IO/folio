/* ============================================
   PORTFOLIO RÉTRO - JavaScript
   Animations et effets interactifs
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
	// Initialize all effects
	initTypingEffect();
	initCompileAnimation();
	initSkillBars();
	initSmoothScroll();
	initGlitchEffect();
	initKonamiCode();
	initLanguageSwitcher();
});

/* === Language Switcher === */
function initLanguageSwitcher() {
	const langButtons = document.querySelectorAll('.lang-btn');
	const body = document.body;

	// Language-specific content
	const languageContent = {
		c: {
			theme: '',
			compileCommand: 'gcc -Wall -Wextra -Werror portfolio.c',
			compileMessages: [
				'Compiling portfolio.c...',
				'Linking objects...',
				'Resolving symbols...',
				'Optimizing with -O2...',
				'Build successful!'
			],
			sectionHeaders: {
				about: 'about.c',
				skills: 'memory_map.h',
				projects: 'projects/',
				contact: 'connect.sh'
			},
			aboutCode: `<span class="line-number"> 1</span><span class="comment">/*</span>
<span class="line-number"> 2</span><span class="comment">** ████████████████████████████████████████</span>
<span class="line-number"> 3</span><span class="comment">** who_am_i.c - Student Profile</span>
<span class="line-number"> 4</span><span class="comment">** ████████████████████████████████████████</span>
<span class="line-number"> 5</span><span class="comment">*/</span>
<span class="line-number"> 6</span>
<span class="line-number"> 7</span><span class="keyword">typedef struct</span> <span class="type">s_student</span>
<span class="line-number"> 8</span>{
<span class="line-number"> 9</span>    <span class="type">char</span>    *name;         <span class="comment">// "Roane"</span>
<span class="line-number">10</span>    <span class="type">char</span>    *school;       <span class="comment">// "42"</span>
<span class="line-number">11</span>    <span class="type">char</span>    *location;     <span class="comment">// "Paris, France"</span>
<span class="line-number">12</span>    <span class="type">char</span>    **passions;    <span class="comment">// {"C", "Low-Level", "Systems"}</span>
<span class="line-number">13</span>}   <span class="type">t_student</span>;
<span class="line-number">14</span>
<span class="line-number">15</span><span class="type">t_student</span>   *<span class="function">init_me</span>(<span class="type">void</span>)
<span class="line-number">16</span>{
<span class="line-number">17</span>    <span class="type">t_student</span>   *me;
<span class="line-number">18</span>
<span class="line-number">19</span>    me = <span class="function">malloc</span>(<span class="keyword">sizeof</span>(<span class="type">t_student</span>));
<span class="line-number">20</span>    <span class="keyword">if</span> (!me)
<span class="line-number">21</span>        <span class="keyword">return</span> (<span class="number">NULL</span>);
<span class="line-number">22</span>    me->name = <span class="function">ft_strdup</span>(<span class="string">"Roane"</span>);
<span class="line-number">23</span>    me->school = <span class="function">ft_strdup</span>(<span class="string">"42"</span>);
<span class="line-number">24</span>    me->passion = <span class="string">"Building from scratch"</span>;
<span class="line-number">25</span>    <span class="keyword">return</span> (me);
<span class="line-number">26</span>}`,
			terminalTitle: 'vim about.c',
			footerText: 'Built with <span style="color: var(--terminal-green);">♥</span> and malloc()'
		},
		python: {
			theme: 'theme-python',
			compileCommand: 'python3 portfolio.py',
			compileMessages: [
				'Importing modules...',
				'Loading dependencies...',
				'Initializing Flask app...',
				'Starting server...',
				'✨ Ready! Running on localhost:5000'
			],
			sectionHeaders: {
				about: 'about.py',
				skills: 'skills.json',
				projects: 'projects/',
				contact: 'connect.py'
			},
			aboutCode: `<span class="line-number"> 1</span><span class="comment"># ████████████████████████████████████████</span>
<span class="line-number"> 2</span><span class="comment"># who_am_i.py - Student Profile</span>
<span class="line-number"> 3</span><span class="comment"># ████████████████████████████████████████</span>
<span class="line-number"> 4</span>
<span class="line-number"> 5</span><span class="keyword">from</span> <span class="type">dataclasses</span> <span class="keyword">import</span> <span class="function">dataclass</span>
<span class="line-number"> 6</span><span class="keyword">from</span> <span class="type">typing</span> <span class="keyword">import</span> <span class="type">List</span>
<span class="line-number"> 7</span>
<span class="line-number"> 8</span><span class="function">@dataclass</span>
<span class="line-number"> 9</span><span class="keyword">class</span> <span class="type">Student</span>:
<span class="line-number">10</span>    name: <span class="type">str</span> = <span class="string">"Roane"</span>
<span class="line-number">11</span>    school: <span class="type">str</span> = <span class="string">"42"</span>
<span class="line-number">12</span>    location: <span class="type">str</span> = <span class="string">"Paris, France"</span>
<span class="line-number">13</span>    passions: <span class="type">List</span>[<span class="type">str</span>] = <span class="keyword">None</span>
<span class="line-number">14</span>
<span class="line-number">15</span>    <span class="keyword">def</span> <span class="function">__post_init__</span>(<span class="type">self</span>):
<span class="line-number">16</span>        <span class="type">self</span>.passions = [<span class="string">"Python"</span>, <span class="string">"AI"</span>, <span class="string">"Web Dev"</span>]
<span class="line-number">17</span>
<span class="line-number">18</span>    <span class="keyword">def</span> <span class="function">introduce</span>(<span class="type">self</span>) -> <span class="type">str</span>:
<span class="line-number">19</span>        <span class="keyword">return</span> <span class="string">f"Hi! I'm {self.name} from {self.school}"</span>
<span class="line-number">20</span>
<span class="line-number">21</span>
<span class="line-number">22</span><span class="comment"># Create instance</span>
<span class="line-number">23</span>me = <span class="function">Student</span>()
<span class="line-number">24</span><span class="function">print</span>(me.<span class="function">introduce</span>())`,
			terminalTitle: 'python3 about.py',
			footerText: 'Built with <span style="color: #ffd43b;">♥</span> and pip install'
		}
	};

	langButtons.forEach(btn => {
		btn.addEventListener('click', () => {
			const lang = btn.dataset.lang;
			const content = languageContent[lang];

			// Update active button
			langButtons.forEach(b => b.classList.remove('active'));
			btn.classList.add('active');

			// Update body theme
			body.className = content.theme;

			// Update compile bar
			const terminalTitle = document.querySelector('.compile-bar .terminal-title');
			if (terminalTitle) {
				terminalTitle.textContent = content.compileCommand;
			}

			// Update section headers
			const aboutHeader = document.querySelector('#about .section-header');
			const skillsHeader = document.querySelector('#skills .section-header');
			const projectsHeader = document.querySelector('#projects .section-header');
			const contactHeader = document.querySelector('#contact .section-header');

			if (aboutHeader) aboutHeader.textContent = content.sectionHeaders.about;
			if (skillsHeader) skillsHeader.textContent = content.sectionHeaders.skills;
			if (projectsHeader) projectsHeader.textContent = content.sectionHeaders.projects;
			if (contactHeader) contactHeader.textContent = content.sectionHeaders.contact;

			// Update about code
			const aboutCode = document.querySelector('.about-code');
			if (aboutCode) {
				aboutCode.innerHTML = content.aboutCode;
			}

			// Update terminal title in about section
			const aboutTerminalTitle = document.querySelector('#about .terminal-title');
			if (aboutTerminalTitle) {
				aboutTerminalTitle.textContent = content.terminalTitle;
			}

			// Update footer
			const footerText = document.querySelector('footer p:first-child');
			if (footerText) {
				footerText.innerHTML = `
                    <span class="memory-address">0x00000000</span> | 
                    ${content.footerText} |
                    <span class="memory-address">0xFFFFFFFF</span>
                `;
			}

			// Replay compile animation with new messages
			replayCompileAnimation(content.compileMessages);

			// Log to console
			console.log(`%c🔄 Switched to ${lang.toUpperCase()} theme`, 'color: #ffd43b; font-weight: bold;');
		});
	});
}

function replayCompileAnimation(messages) {
	const progressText = document.querySelector('.progress-text');
	const progressFill = document.querySelector('.progress-fill');

	if (!progressText || !progressFill) return;

	// Reset animation
	progressFill.style.animation = 'none';
	progressFill.offsetHeight; // Trigger reflow
	progressFill.style.animation = 'compile 2s ease-out forwards';

	let messageIndex = 0;
	progressText.textContent = messages[0];

	const messageInterval = setInterval(() => {
		messageIndex++;
		if (messageIndex < messages.length) {
			progressText.textContent = messages[messageIndex];
		} else {
			clearInterval(messageInterval);
			progressText.style.color = 'var(--terminal-green)';
		}
	}, 400);
}

/* === Typing Effect === */
function initTypingEffect() {
	const typingElements = document.querySelectorAll('.typing-text');

	typingElements.forEach(element => {
		const text = element.textContent;
		element.textContent = '';
		element.style.visibility = 'visible';

		let i = 0;
		const typeInterval = setInterval(() => {
			if (i < text.length) {
				element.textContent += text.charAt(i);
				i++;
			} else {
				clearInterval(typeInterval);
			}
		}, 50);
	});
}

/* === Compile Animation === */
function initCompileAnimation() {
	const progressText = document.querySelector('.progress-text');
	const progressFill = document.querySelector('.progress-fill');

	if (!progressText || !progressFill) return;

	const messages = [
		'Compiling portfolio.c...',
		'Linking objects...',
		'Resolving symbols...',
		'Optimizing with -O2...',
		'Build successful!'
	];

	let messageIndex = 0;

	// Update compilation messages
	const messageInterval = setInterval(() => {
		if (messageIndex < messages.length) {
			progressText.textContent = messages[messageIndex];
			messageIndex++;
		} else {
			clearInterval(messageInterval);
			progressText.style.color = 'var(--terminal-green)';
		}
	}, 600);
}

/* === Skill Bars Animation === */
function initSkillBars() {
	const skillFills = document.querySelectorAll('.skill-fill');

	const observer = new IntersectionObserver((entries) => {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				const fill = entry.target;
				const targetWidth = fill.style.width;
				fill.style.width = '0%';

				setTimeout(() => {
					fill.style.width = targetWidth;
				}, 200);

				observer.unobserve(fill);
			}
		});
	}, { threshold: 0.5 });

	skillFills.forEach(fill => observer.observe(fill));
}

/* === Smooth Scroll === */
function initSmoothScroll() {
	document.querySelectorAll('a[href^="#"]').forEach(anchor => {
		anchor.addEventListener('click', function (e) {
			e.preventDefault();
			const target = document.querySelector(this.getAttribute('href'));
			if (target) {
				target.scrollIntoView({
					behavior: 'smooth',
					block: 'start'
				});
			}
		});
	});
}

/* === Glitch Effect Enhancement === */
function initGlitchEffect() {
	const glitchElements = document.querySelectorAll('.glitch');

	glitchElements.forEach(element => {
		element.addEventListener('mouseenter', () => {
			element.classList.add('glitching');
		});

		element.addEventListener('mouseleave', () => {
			element.classList.remove('glitching');
		});
	});
}

/* === Konami Code Easter Egg === */
function initKonamiCode() {
	const konamiCode = [
		'ArrowUp', 'ArrowUp',
		'ArrowDown', 'ArrowDown',
		'ArrowLeft', 'ArrowRight',
		'ArrowLeft', 'ArrowRight',
		'KeyB', 'KeyA'
	];

	let konamiIndex = 0;

	document.addEventListener('keydown', (e) => {
		if (e.code === konamiCode[konamiIndex]) {
			konamiIndex++;

			if (konamiIndex === konamiCode.length) {
				activateMatrixMode();
				konamiIndex = 0;
			}
		} else {
			konamiIndex = 0;
		}
	});
}

/* === Matrix Mode Easter Egg === */
function activateMatrixMode() {
	// Create matrix rain container
	const matrixContainer = document.createElement('div');
	matrixContainer.id = 'matrix-rain';
	matrixContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 9999;
        overflow: hidden;
    `;
	document.body.appendChild(matrixContainer);

	// Create falling characters
	const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
	const columns = Math.floor(window.innerWidth / 20);

	for (let i = 0; i < columns; i++) {
		createMatrixColumn(matrixContainer, chars, i * 20);
	}

	// Remove after 5 seconds
	setTimeout(() => {
		matrixContainer.remove();
	}, 5000);

	// Show secret message
	const message = document.createElement('div');
	message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 2rem;
        color: var(--terminal-green);
        text-shadow: 0 0 20px var(--terminal-green);
        z-index: 10000;
        font-family: var(--font-mono);
        animation: pulse 0.5s ease-in-out infinite;
    `;
	message.textContent = '> Wake up, Neo...';
	document.body.appendChild(message);

	setTimeout(() => {
		message.textContent = '> The Matrix has you...';
	}, 2000);

	setTimeout(() => {
		message.remove();
	}, 4500);
}

function createMatrixColumn(container, chars, xPos) {
	const column = document.createElement('div');
	column.style.cssText = `
        position: absolute;
        left: ${xPos}px;
        top: -100%;
        font-size: 16px;
        font-family: var(--font-mono);
        color: var(--terminal-green);
        text-shadow: 0 0 10px var(--terminal-green);
        animation: fall ${2 + Math.random() * 3}s linear forwards;
        animation-delay: ${Math.random() * 2}s;
    `;

	// Generate random characters
	let text = '';
	for (let i = 0; i < 30; i++) {
		text += chars.charAt(Math.floor(Math.random() * chars.length)) + '<br>';
	}
	column.innerHTML = text;

	container.appendChild(column);
}

// Add falling animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        0% { top: -100%; opacity: 1; }
        100% { top: 100%; opacity: 0.3; }
    }
    
    @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
    }
`;
document.head.appendChild(style);

/* === Console Easter Egg === */
console.log(`
%c
    ██████╗  ██████╗  █████╗ ███╗   ██╗███████╗
    ██╔══██╗██╔═══██╗██╔══██╗████╗  ██║██╔════╝
    ██████╔╝██║   ██║███████║██╔██╗ ██║█████╗  
    ██╔══██╗██║   ██║██╔══██║██║╚██╗██║██╔══╝  
    ██║  ██║╚██████╔╝██║  ██║██║ ╚████║███████╗
    ╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═══╝╚══════╝
    
    Hey, fellow developer! 👋
    Nice to see you checking the console.
    Try the Konami code for a surprise! ↑↑↓↓←→←→BA
    
`, 'color: #00ff41; font-family: monospace;');
