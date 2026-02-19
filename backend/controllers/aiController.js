const colorSchemes = {
  protanopia: {
    '--primary': '#0077BB', '--primary-dark': '#005588', '--primary-light': '#4DA8DA',
    '--accent': '#009988', '--danger': '#CC3311', '--success': '#009988', '--warning': '#EE7733', '--secondary': '#EE7733',
    '--bg-primary': '#FFFFFF', '--bg-secondary': '#F8FAFB', '--bg-page': '#F2F6F8',
    '--text-primary': '#0F172A', '--text-secondary': '#555555', '--border-color': '#D8E0E5',
    '--card-bg': '#FFFFFF', '--card-border': '1px solid #D8E0E5',
    '--card-shadow': '0 1px 3px rgba(0,0,0,0.04)', '--gradient-primary': 'linear-gradient(135deg, #0077BB, #009988)',
    '--nav-bg': 'rgba(255,255,255,0.92)', '--sidebar-bg': '#FFFFFF',
  },
  deuteranopia: {
    '--primary': '#0077BB', '--primary-dark': '#005588', '--primary-light': '#4DA8DA',
    '--accent': '#33BBEE', '--danger': '#CC3311', '--success': '#0077BB', '--warning': '#EE7733', '--secondary': '#EE7733',
    '--bg-primary': '#FFFFFF', '--bg-secondary': '#F5F9FC', '--bg-page': '#F0F5F8',
    '--text-primary': '#0F172A', '--text-secondary': '#555555', '--border-color': '#D5DFE6',
    '--card-bg': '#FFFFFF', '--card-border': '1px solid #D5DFE6',
    '--card-shadow': '0 1px 3px rgba(0,0,0,0.04)', '--gradient-primary': 'linear-gradient(135deg, #0077BB, #33BBEE)',
    '--nav-bg': 'rgba(255,255,255,0.92)', '--sidebar-bg': '#FFFFFF',
  },
  tritanopia: {
    '--primary': '#CC3311', '--primary-dark': '#991100', '--primary-light': '#E57755',
    '--accent': '#EE3377', '--danger': '#CC3311', '--success': '#009988', '--warning': '#DDAA33', '--secondary': '#0077BB',
    '--bg-primary': '#FFFFFF', '--bg-secondary': '#FDF8F6', '--bg-page': '#F8F3F1',
    '--text-primary': '#0F172A', '--text-secondary': '#555555', '--border-color': '#E5D8D5',
    '--card-bg': '#FFFFFF', '--card-border': '1px solid #E5D8D5',
    '--card-shadow': '0 1px 3px rgba(0,0,0,0.04)', '--gradient-primary': 'linear-gradient(135deg, #CC3311, #EE3377)',
    '--nav-bg': 'rgba(255,255,255,0.92)', '--sidebar-bg': '#FFFFFF',
  },
  highContrast: {
    '--primary': '#000000', '--primary-dark': '#000000', '--primary-light': '#333333',
    '--accent': '#FF6600', '--danger': '#FF0000', '--success': '#008800', '--warning': '#FFD700', '--secondary': '#FF6600',
    '--bg-primary': '#FFFFFF', '--bg-secondary': '#F0F0F0', '--bg-page': '#FFFFFF',
    '--text-primary': '#000000', '--text-secondary': '#333333', '--border-color': '#000000',
    '--card-bg': '#FFFFFF', '--card-border': '2px solid #000000',
    '--card-shadow': 'none', '--gradient-primary': 'linear-gradient(135deg, #000000, #333333)',
    '--nav-bg': '#FFFFFF', '--sidebar-bg': '#FFFFFF',
  },
  dark: {
    '--primary': '#38BDF8', '--primary-dark': '#0284C7', '--primary-light': '#7DD3FC',
    '--accent': '#FBBF24', '--danger': '#F87171', '--success': '#38BDF8', '--warning': '#FBBF24', '--secondary': '#D97706',
    '--bg-primary': '#1C1C1E', '--bg-secondary': '#2C2C2E', '--bg-page': '#141414',
    '--text-primary': '#F5F5F5', '--text-secondary': '#A1A1AA', '--border-color': '#3A3A3C',
    '--card-bg': '#1C1C1E', '--card-border': '1px solid #3A3A3C',
    '--card-shadow': '0 1px 3px rgba(0,0,0,0.2)', '--card-shadow-lg': '0 4px 20px rgba(0,0,0,0.3)',
    '--gradient-primary': 'linear-gradient(135deg, #38BDF8, #0284C7)',
    '--nav-bg': 'rgba(28, 28, 30, 0.92)', '--sidebar-bg': '#1C1C1E',
  },
  ocean: {
    '--primary': '#0EA5E9', '--primary-dark': '#0284C7', '--primary-light': '#38BDF8',
    '--accent': '#06B6D4', '--danger': '#F43F5E', '--success': '#10B981', '--warning': '#F59E0B', '--secondary': '#8B5CF6',
    '--bg-primary': '#FFFFFF', '--bg-secondary': '#F0F9FF', '--bg-page': '#EFF8FF',
    '--text-primary': '#0C4A6E', '--text-secondary': '#64748B', '--border-color': '#BAE6FD',
    '--card-bg': '#FFFFFF', '--card-border': '1px solid #BAE6FD',
    '--card-shadow': '0 1px 3px rgba(14,165,233,0.06)', '--gradient-primary': 'linear-gradient(135deg, #0EA5E9, #06B6D4)',
    '--nav-bg': 'rgba(255,255,255,0.92)', '--sidebar-bg': '#FFFFFF',
  },
  sunset: {
    '--primary': '#EA580C', '--primary-dark': '#C2410C', '--primary-light': '#FB923C',
    '--accent': '#EF4444', '--danger': '#DC2626', '--success': '#16A34A', '--warning': '#EAB308', '--secondary': '#EC4899',
    '--bg-primary': '#FFFFFF', '--bg-secondary': '#FFF7ED', '--bg-page': '#FDF4EB',
    '--text-primary': '#431407', '--text-secondary': '#78716C', '--border-color': '#FED7AA',
    '--card-bg': '#FFFFFF', '--card-border': '1px solid #FED7AA',
    '--card-shadow': '0 1px 3px rgba(234,88,12,0.06)', '--gradient-primary': 'linear-gradient(135deg, #EA580C, #EF4444)',
    '--nav-bg': 'rgba(255,255,255,0.92)', '--sidebar-bg': '#FFFFFF',
  },
  rose: {
    '--primary': '#E11D48', '--primary-dark': '#BE123C', '--primary-light': '#FB7185',
    '--accent': '#EC4899', '--danger': '#DC2626', '--success': '#16A34A', '--warning': '#EAB308', '--secondary': '#8B5CF6',
    '--bg-primary': '#FFFFFF', '--bg-secondary': '#FFF1F2', '--bg-page': '#FEF0F0',
    '--text-primary': '#4C0519', '--text-secondary': '#78716C', '--border-color': '#FECDD3',
    '--card-bg': '#FFFFFF', '--card-border': '1px solid #FECDD3',
    '--card-shadow': '0 1px 3px rgba(225,29,72,0.06)', '--gradient-primary': 'linear-gradient(135deg, #E11D48, #EC4899)',
    '--nav-bg': 'rgba(255,255,255,0.92)', '--sidebar-bg': '#FFFFFF',
  },
};

const effects = {
  glassmorphism: {
    '--card-bg': 'rgba(255,255,255,0.6)',
    '--card-border': '1px solid rgba(255,255,255,0.3)',
    '--card-shadow': '0 8px 32px rgba(0,0,0,0.08)',
    '--nav-bg': 'rgba(255,255,255,0.6)',
    '--sidebar-bg': 'rgba(255,255,255,0.6)',
  },
  neumorphism: {
    '--card-bg': 'var(--bg-secondary)',
    '--card-border': 'none',
    '--card-shadow': '6px 6px 12px rgba(0,0,0,0.06), -6px -6px 12px rgba(255,255,255,0.8)',
  },
  flat: {
    '--card-bg': 'var(--bg-primary)',
    '--card-border': '2px solid var(--primary)',
    '--card-shadow': 'none',
  },
  elevated: {
    '--card-bg': 'var(--bg-primary)',
    '--card-border': '1px solid rgba(0,0,0,0.03)',
    '--card-shadow': '0 20px 40px rgba(0,0,0,0.08)',
  },
};

function parseColorCommand(message) {
  const msg = message.toLowerCase().trim();

  if (msg.includes('colorblind') || msg.includes('colour blind') || msg.includes('color blind')) {
    if (msg.includes('protan')) return { type: 'colorScheme', scheme: 'protanopia' };
    if (msg.includes('deuter')) return { type: 'colorScheme', scheme: 'deuteranopia' };
    if (msg.includes('tritan')) return { type: 'colorScheme', scheme: 'tritanopia' };
    return { type: 'colorScheme', scheme: 'deuteranopia' };
  }
  if (msg.includes('high contrast')) return { type: 'colorScheme', scheme: 'highContrast' };
  if (msg.includes('dark mode') || msg.includes('dark theme')) return { type: 'colorScheme', scheme: 'dark' };
  if (msg.includes('ocean') || msg.includes('blue theme')) return { type: 'colorScheme', scheme: 'ocean' };
  if (msg.includes('sunset') || msg.includes('orange theme') || msg.includes('warm')) return { type: 'colorScheme', scheme: 'sunset' };
  if (msg.includes('rose') || msg.includes('pink theme')) return { type: 'colorScheme', scheme: 'rose' };
  if (msg.includes('light mode') || msg.includes('light theme') || msg.includes('default') || msg.includes('reset')) {
    return { type: 'reset' };
  }

  if (msg.includes('glassmorphism') || msg.includes('glass')) return { type: 'effect', effect: 'glassmorphism' };
  if (msg.includes('neumorphism') || msg.includes('soft') || msg.includes('neu')) return { type: 'effect', effect: 'neumorphism' };
  if (msg.includes('flat')) return { type: 'effect', effect: 'flat' };
  if (msg.includes('elevated') || msg.includes('shadow')) return { type: 'effect', effect: 'elevated' };

  const namedColors = {
    red: '#DC2626', blue: '#2563EB', green: '#059669', purple: '#7C3AED',
    pink: '#EC4899', orange: '#EA580C', yellow: '#EAB308', cyan: '#06B6D4',
    teal: '#0D9488', indigo: '#4F46E5', violet: '#7C3AED', rose: '#E11D48',
    emerald: '#059669', sky: '#0EA5E9', amber: '#D97706', lime: '#65A30D',
    fuchsia: '#C026D3', slate: '#475569', black: '#171717',
  };

  const colorMatch = msg.match(/(?:change|set|make)\s+(?:the\s+)?(?:primary\s+)?(?:color|colour)\s+(?:to\s+)?([a-z]+|#[0-9a-f]{3,8})/);
  if (colorMatch) {
    const val = namedColors[colorMatch[1]] || colorMatch[1];
    return { type: 'customColor', target: 'primary', value: val };
  }

  const bgMatch = msg.match(/(?:change|set|make)\s+(?:the\s+)?(?:background|bg)\s+(?:color\s+)?(?:to\s+)?([a-z]+|#[0-9a-f]{3,8})/);
  if (bgMatch) {
    const val = namedColors[bgMatch[1]] || bgMatch[1];
    return { type: 'customColor', target: 'background', value: val };
  }

  for (const [name, hex] of Object.entries(namedColors)) {
    if (msg === name || msg === `${name} theme` || msg === `make it ${name}`) {
      return { type: 'customColor', target: 'primary', value: hex };
    }
  }

  return null;
}

function darken(hex, amount = 30) {
  let r = parseInt(hex.slice(1, 3), 16);
  let g = parseInt(hex.slice(3, 5), 16);
  let b = parseInt(hex.slice(5, 7), 16);
  r = Math.max(0, r - amount); g = Math.max(0, g - amount); b = Math.max(0, b - amount);
  return `#${r.toString(16).padStart(2,'0')}${g.toString(16).padStart(2,'0')}${b.toString(16).padStart(2,'0')}`;
}

function lighten(hex, amount = 60) {
  let r = parseInt(hex.slice(1, 3), 16);
  let g = parseInt(hex.slice(3, 5), 16);
  let b = parseInt(hex.slice(5, 7), 16);
  r = Math.min(255, r + amount); g = Math.min(255, g + amount); b = Math.min(255, b + amount);
  return `#${r.toString(16).padStart(2,'0')}${g.toString(16).padStart(2,'0')}${b.toString(16).padStart(2,'0')}`;
}

function parseComponentQuery(message) {
  const msg = message.toLowerCase();
  const components = {
    navbar: { location: 'Top of every page (fixed)', description: 'Navigation bar with logo, user info, and logout.' },
    sidebar: { location: 'Left side of all dashboard pages', description: 'Navigation menu with role-specific links.' },
    login: { location: 'Main landing page (/login)', description: 'Three-tab login form for Admin, Faculty, Student.' },
    dashboard: { location: 'Home page after login (/{role}/dashboard)', description: 'Overview with statistics.' },
    'manage students': { location: 'Admin > Students (/admin/students)', description: 'Student list with search, add, CSV import, delete.' },
    'manage faculty': { location: 'Admin > Faculty (/admin/faculty)', description: 'Faculty list with add and delete.' },
    'manage groups': { location: 'Admin > Groups (/admin/groups)', description: 'Create batches with students and faculty.' },
    'project titles': { location: 'Admin > Projects (/admin/projects)', description: 'CRUD for project titles.' },
    'manage phases': { location: 'Admin > Phases (/admin/phases)', description: 'Create submission phases with deadlines.' },
    'view batches': { location: 'Faculty > My Batches (/faculty/batches)', description: 'Batches assigned to faculty.' },
    'evaluate': { location: 'Faculty > Evaluate (/faculty/evaluate)', description: 'View student PDFs, give marks and feedback.' },
    'submit report': { location: 'Student > Submit (/student/submit)', description: 'Upload PDF reports per phase.' },
    'view marks': { location: 'Student > Marks (/student/marks)', description: 'Marks per phase with totals.' },
    'ai assistant': { location: 'Floating button bottom-right', description: 'Chat for theme, effects, accessibility, and help.' },
  };

  for (const [key, info] of Object.entries(components)) {
    if (msg.includes(key)) return { found: true, component: key, ...info };
  }
  if (msg.includes('where') || msg.includes('find') || msg.includes('component') || msg.includes('all')) {
    return { found: false, allComponents: Object.entries(components).map(([name, info]) => ({ name, ...info })) };
  }
  return null;
}

exports.processAICommand = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ message: 'Message is required' });

    const componentQuery = parseComponentQuery(message);
    if (componentQuery) {
      if (componentQuery.found) {
        return res.json({
          type: 'componentInfo',
          response: `**${componentQuery.component}** is at: **${componentQuery.location}**\n\n${componentQuery.description}`,
          data: componentQuery,
        });
      }
      return res.json({
        type: 'componentList',
        response: 'Here are all components:',
        data: componentQuery.allComponents,
      });
    }

    const colorCommand = parseColorCommand(message);
    if (colorCommand) {
      switch (colorCommand.type) {
        case 'colorScheme':
          return res.json({
            type: 'themeChange',
            response: `Applied **${colorCommand.scheme}** theme!`,
            data: { variables: colorSchemes[colorCommand.scheme] },
          });
        case 'effect':
          return res.json({
            type: 'effectChange',
            response: `Applied **${colorCommand.effect}** effect!`,
            data: { variables: effects[colorCommand.effect] },
          });
        case 'customColor': {
          const val = colorCommand.value;
          let vars;
          if (colorCommand.target === 'background') {
            vars = { '--bg-page': val, '--bg-secondary': lighten(val, 10) };
          } else {
            vars = {
              '--primary': val,
              '--primary-dark': darken(val),
              '--primary-light': lighten(val),
              '--gradient-primary': `linear-gradient(135deg, ${val}, ${darken(val)})`,
            };
          }
          return res.json({
            type: 'themeChange',
            response: `Changed **${colorCommand.target}** color to **${val}**!`,
            data: { variables: vars },
          });
        }
        case 'reset':
          return res.json({ type: 'reset', response: 'Reset to default sky blue & brown theme!', data: {} });
      }
    }

    res.json({
      type: 'help',
      response: `I can customize this website! Try:\n\n**Themes:** "Dark mode", "Ocean", "Sunset", "Rose"\n**Colors:** "Change color to purple/red/pink..."\n**Effects:** "Glassmorphism", "Neumorphism", "Elevated"\n**Accessibility:** "Colorblind mode", "High contrast"\n**Navigation:** "Where is the sidebar?", "Show all components"\n**Reset:** "Reset" to restore defaults`,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAvailableThemes = (req, res) => {
  res.json({ colorSchemes: Object.keys(colorSchemes), effects: Object.keys(effects) });
};
