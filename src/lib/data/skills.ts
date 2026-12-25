export const skillCategories: Record<string, string[]> = {
  'Programovací jazyky': ['C++', 'C#', 'C', 'GLSL', 'SQL', 'PL/SQL', 'Java', 'Haskell', 'JavaScript', 'TypeScript', 'Python'],
  'Skriptovací jazyky': ['Batch', 'Bash'],
  'Frameworky': ['SvelteKit', 'React', 'Next.js', 'Blazor', 'Express', 'Django', 'Ionic', 'Cordova', 'JavaFX'],
  'Databáze': ['PostgreSQL', 'SQLite', 'Prisma', 'Neon'],
  'Runtimy': ['.NET', 'Node.js', 'Tampermonkey', 'WebAssembly'],
  'Knihovny': ['OpenGL', 'OpenMP', 'Bootstrap', 'jQuery'],
  'Vývojová prostředí': ['Visual Studio', 'Visual Studio Code', 'IntelliJ IDEA', 'SSMS'],
  'Verzování': ['Git', 'GitHub', 'GitLab'],
  'Sestavení': ['GNU Make', 'Vite', 'npm', 'Maven', 'Gradle', 'SWIG', 'Emscripten'],
  'CI/CD': ['GitHub Actions', 'Dependabot'],
  'Kvalita kódu': ['Doxygen', 'SonarQube', 'Semgrep', 'ESLint', 'Prettier'],
  'Testování': ['JUnit', 'Postman'],
  'Optimalizace': ['esbuild', 'PurgeCSS', 'SVGO'],
  'Sítě': ['PuTTY', 'Packet Tracer'],
  'Návrh': ['Visual Paradigm', 'Scene Builder'],
  'Operační systémy': ['Windows', 'Linux', 'Android'],
  'Nasazení': ['Cloudflare', 'Netlify', 'Render'],
  'Formuláře': ['Formspree', 'Web3Forms'],
  'Služby': ['Make', 'ntfy', 'AWT', 'hCaptcha', 'Shizuku'],
  'Kontejnerizace': ['Docker'],
  'Virtualizace': ['VirtualBox', 'VMware']
};

export const allSkills = Object.values(skillCategories).flat();
export const uniqueSkills = [...new Set(allSkills)];