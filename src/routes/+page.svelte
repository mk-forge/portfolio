<svelte:head>
  <title>MK | Vývojář: portfolio s dovednostmi</title>
</svelte:head>

<script lang="ts">
  import {
    CLogo, CppLogo, CSharpLogo, GradleLogo, DoxygenLogo, PostmanLogo, BootstrapLogo, OpenGLLogo, PrismaLogo, SwigLogo, ExpressLogo, BlazorLogo, PostgreSQLLogo, SQLiteLogo, NextJSLogo, IntelliJIDEALogo, BashLogo, BatchLogo, JavaScriptLogo, TypeScriptLogo, NodeJSLogo, GNUMakeLogo, ViteLogo, DatabaseIcon, PythonLogo, CordovaLogo, IonicLogo, EmscriptenLogo, PacketTracerLogo, VirtualBoxLogo, VmwareLogo, SvelteKitLogo, TampermonkeyLogo, FormspreeLogo, JavaLogo, HaskellLogo, ReactLogo, DotnetLogo, DjangoLogo, WebAssemblyLogo, VisualStudioLogo, VisualStudioCodeLogo, GitLogo, GitLabLogo, GitHubLogo, CloudflareLogo, NetlifyLogo, MavenLogo, SonarQubeLogo, ESLintLogo, PuttyLogo, WindowsLogo, AndroidLogo, LinuxLogo, RenderLogo, NeonLogo, DockerLogo, MakeLogo, NtfyLogo, NpmLogo, VisualParadigmLogo, GitHubActionsLogo, DependabotLogo, PrettierLogo, JQueryLogo, SSMSLogo, SVGOLogo, EsbuildLogo, PurgeCSSLogo, AWTLogo, HCaptchaLogo, Web3FormsLogo, GLSLLogo, JavaFXLogo, SceneBuilderLogo, OpenMPLogo, SemgrepLogo, ShizukuLogo, JUnitLogo,
    CLogoOriginal, CppLogoOriginal, CSharpLogoOriginal, GradleLogoOriginal, DoxygenLogoOriginal, PostmanLogoOriginal, BootstrapLogoOriginal, OpenGLLogoOriginal, PrismaLogoOriginal, BlazorLogoOriginal, PostgreSQLLogoOriginal, SQLiteLogoOriginal, NextJSLogoOriginal, IntelliJIDEALogoOriginal, BashLogoOriginal, BatchLogoOriginal, JavaScriptLogoOriginal, TypeScriptLogoOriginal, NodeJSLogoOriginal, PythonLogoOriginal, CordovaLogoOriginal, IonicLogoOriginal, PacketTracerLogoOriginal, VirtualBoxLogoOriginal, VmwareLogoOriginal, SvelteKitLogoOriginal, TampermonkeyLogoOriginal, FormspreeLogoOriginal, JavaLogoOriginal, HaskellLogoOriginal, ReactLogoOriginal, DotnetLogoOriginal, DjangoLogoOriginal, WebAssemblyLogoOriginal, VisualStudioLogoOriginal, VisualStudioCodeLogoOriginal, GitLogoOriginal, GitLabLogoOriginal, GitHubLogoOriginal, CloudflareLogoOriginal, NetlifyLogoOriginal, MavenLogoOriginal, SonarQubeLogoOriginal, ESLintLogoOriginal, PuttyLogoOriginal, WindowsLogoOriginal, AndroidLogoOriginal, LinuxLogoOriginal, ViteLogoOriginal, DatabaseIconOriginal, EmscriptenLogoOriginal, NeonLogoOriginal, DockerLogoOriginal, MakeLogoOriginal, NtfyLogoOriginal, NpmLogoOriginal, VisualParadigmLogoOriginal, PrettierLogoOriginal, GitHubActionsLogoOriginal, DependabotLogoOriginal, JQueryLogoOriginal, SSMSLogoOriginal, SVGOLogoOriginal, EsbuildLogoOriginal, AWTLogoOriginal, HCaptchaLogoOriginal, Web3FormsLogoOriginal, JavaFXLogoOriginal, SceneBuilderLogoOriginal, OpenMPLogoOriginal, SemgrepLogoOriginal, ShizukuLogoOriginal, JUnitLogoOriginal,
  } from '$lib/assets/icons';
  import { onMount } from 'svelte';
  import { skillCategories, uniqueSkills } from '$lib/data/skills';
  import '$lib/styles/home.css';

  let hydrated = $state(false);
  let activeCategory = $state('Vše');
  let categories = ['Vše', ...Object.keys(skillCategories)];

  function isSkillActive(skillName: string): boolean {
    if (activeCategory == 'Vše')
      return true;
    
    return skillCategories[activeCategory]?.includes(skillName) ?? false;
  }

  onMount(() => {
    hydrated = true;
  });
</script>

<div class="page" class:hydrated>
  <div class="home-page">
    <div class="profile-card">
      <div class="profile-text">
        <h1 class="heading"><span class="heading-prefix">></span> O mně</h1>
        <p class="subtitle">
          Jsem vývojář s přesahem od systémového programování v C++ po webové technologie jako SvelteKit a React. Baví mě řešit zajímavé problémy, jsem absolventem VŠB-TUO (Bc.). Aktuálně pracuji jako vývojář a ve volném čase dělám na vlastních projektech.
        </p>
      </div>
      <div class="stats">
        <img class="stats-dark" src="https://github-stats-extended.vercel.app/api/top-langs/?username=mk-forge&layout=donut&langs_count=6&hide=html,css,swig,batchfile,makefile&theme=default&hide_title=true" width="350" height="217" alt="Top Languages" loading="lazy" decoding="async"/>
        <img class="stats-light" src="https://github-stats-extended.vercel.app/api/top-langs/?username=mk-forge&layout=donut&langs_count=6&hide=html,css,swig,batchfile,makefile&theme=one_dark_pro&hide_title=true" width="350" height="217" alt="Top Languages" loading="lazy" decoding="async"/>
      </div>
    </div>

    <div class="profile-card filter-card">
      <div class="profile-text">
        <h2 class="skills"><span class="heading-prefix">></span> Dovednosti</h2>
        <div class="category-buttons">
          {#each categories as category}
            <button class="category-btn" class:active={activeCategory == category} onclick={() => activeCategory = category}>
              {category}
              {#if category == 'Vše'}
                ({uniqueSkills.length})
              {/if}
            </button>
          {/each}
        </div>
      </div>
    </div>

    <div class="skills-grid-2col">
      <div class="skills-card-wide">
        <div class="skills-section">
          <h3 class="heading"><span class="heading-prefix">></span> Programovací & skriptovací jazyky</h3>
          <div class="skill-items">
            <span class="skill-item" class:disabled={!isSkillActive('C++')}><span class="logo-wrapper"><img src={CppLogo} alt="C++" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={CppLogoOriginal} alt="C++" class="custom-logo logo-hover"/></span> C++</span>
            <span class="skill-item" class:disabled={!isSkillActive('C#')}><span class="logo-wrapper"><img src={CSharpLogo} alt="C#" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={CSharpLogoOriginal} alt="C#" class="custom-logo logo-hover"/></span> C#</span>
            <span class="skill-item" class:disabled={!isSkillActive('C')}><span class="logo-wrapper"><img src={CLogo} alt="C" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={CLogoOriginal} alt="C" class="custom-logo logo-hover"/></span> C</span>
            <span class="skill-item" class:disabled={!isSkillActive('GLSL')}><img src={GLSLLogo} alt="GLSL" class="custom-logo logo-default" loading="lazy" decoding="async"/> GLSL</span>
            <span class="skill-item" class:disabled={!isSkillActive('SQL')}><span class="logo-wrapper"><img src={DatabaseIcon} alt="SQL" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={DatabaseIconOriginal} alt="SQL" class="custom-logo logo-hover"/></span> SQL</span>
            <span class="skill-item" class:disabled={!isSkillActive('PL/SQL')}><span class="logo-wrapper"><img src={DatabaseIcon} alt="PL/SQL" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={DatabaseIconOriginal} alt="PL/SQL" class="custom-logo logo-hover"/></span> PL/SQL</span>
            <span class="skill-item" class:disabled={!isSkillActive('Java')}><span class="logo-wrapper"><img src={JavaLogo} alt="Java" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={JavaLogoOriginal} alt="Java" class="custom-logo logo-hover"/></span> Java</span>
            <span class="skill-item" class:disabled={!isSkillActive('JavaScript')}><span class="logo-wrapper"><img src={JavaScriptLogo} alt="JavaScript" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={JavaScriptLogoOriginal} alt="JavaScript" class="custom-logo logo-hover"/></span> JavaScript</span>
            <span class="skill-item" class:disabled={!isSkillActive('TypeScript')}><span class="logo-wrapper"><img src={TypeScriptLogo} alt="TypeScript" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={TypeScriptLogoOriginal} alt="TypeScript" class="custom-logo logo-hover"/></span> TypeScript</span>
            <span class="skill-item" class:disabled={!isSkillActive('Python')}><span class="logo-wrapper"><img src={PythonLogo} alt="Python" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={PythonLogoOriginal} alt="Python" class="custom-logo logo-hover"/></span> Python</span>
            <span class="skill-item" class:disabled={!isSkillActive('Haskell')}><span class="logo-wrapper"><img src={HaskellLogo} alt="Haskell" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={HaskellLogoOriginal} alt="Haskell" class="custom-logo logo-hover"/></span> Haskell</span>
            <span class="skill-item" class:disabled={!isSkillActive('Batch')}><span class="logo-wrapper"><img src={BatchLogo} alt="Batch" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={BatchLogoOriginal} alt="Batch" class="custom-logo logo-hover"/></span> Batch</span>
            <span class="skill-item" class:disabled={!isSkillActive('Bash')}><span class="logo-wrapper"><img src={BashLogo} alt="Bash" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={BashLogoOriginal} alt="Bash" class="custom-logo logo-hover"/></span> Bash</span>
          </div>
        </div>
      </div>

      <div class="skills-card-wide">
        <div class="skills-section">
          <h3 class="heading"><span class="heading-prefix">></span> Technologie & frameworky</h3>
          <div class="skill-items">
            <span class="skill-item" class:disabled={!isSkillActive('SvelteKit')}><span class="logo-wrapper"><img src={SvelteKitLogo} alt="SvelteKit" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={SvelteKitLogoOriginal} alt="SvelteKit" class="custom-logo logo-hover"/></span> SvelteKit</span>
            <span class="skill-item" class:disabled={!isSkillActive('React')}><span class="logo-wrapper"><img src={ReactLogo} alt="React" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={ReactLogoOriginal} alt="React" class="custom-logo logo-hover"/></span> React</span>
            <span class="skill-item" class:disabled={!isSkillActive('Next.js')}><span class="logo-wrapper"><img src={NextJSLogo} alt="Next.js" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={NextJSLogoOriginal} alt="Next.js" class="custom-logo logo-hover"/></span> Next.js</span>
            <span class="skill-item" class:disabled={!isSkillActive('Blazor')}><span class="logo-wrapper"><img src={BlazorLogo} alt="Blazor" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={BlazorLogoOriginal} alt="Blazor" class="custom-logo logo-hover"/></span> Blazor</span>
            <span class="skill-item" class:disabled={!isSkillActive('Express')}><img src={ExpressLogo} alt="Express" class="custom-logo logo-default" loading="lazy" decoding="async"/> Express</span>
            <span class="skill-item" class:disabled={!isSkillActive('Django')}><span class="logo-wrapper"><img src={DjangoLogo} alt="Django" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={DjangoLogoOriginal} alt="Django" class="custom-logo logo-hover"/></span> Django</span>
            <span class="skill-item" class:disabled={!isSkillActive('Ionic')}><span class="logo-wrapper"><img src={IonicLogo} alt="Ionic" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={IonicLogoOriginal} alt="Ionic" class="custom-logo logo-hover"/></span> Ionic</span>
            <span class="skill-item" class:disabled={!isSkillActive('Cordova')}><span class="logo-wrapper"><img src={CordovaLogo} alt="Cordova" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={CordovaLogoOriginal} alt="Cordova" class="custom-logo logo-hover"/></span> Cordova</span>
            <span class="skill-item" class:disabled={!isSkillActive('JavaFX')}><span class="logo-wrapper"><img src={JavaFXLogo} alt="JavaFX" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={JavaFXLogoOriginal} alt="JavaFX" class="custom-logo logo-hover"/></span> JavaFX</span>
            <span class="skill-item" class:disabled={!isSkillActive('PostgreSQL')}><span class="logo-wrapper"><img src={PostgreSQLLogo} alt="PostgreSQL" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={PostgreSQLLogoOriginal} alt="PostgreSQL" class="custom-logo logo-hover"/></span> PostgreSQL</span>
            <span class="skill-item" class:disabled={!isSkillActive('SQLite')}><span class="logo-wrapper"><img src={SQLiteLogo} alt="SQLite" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={SQLiteLogoOriginal} alt="SQLite" class="custom-logo logo-hover"/></span> SQLite</span>
            <span class="skill-item" class:disabled={!isSkillActive('Prisma')}><span class="logo-wrapper"><img src={PrismaLogo} alt="Prisma" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={PrismaLogoOriginal} alt="Prisma" class="custom-logo logo-hover"/></span> Prisma</span>
            <span class="skill-item" class:disabled={!isSkillActive('Tampermonkey')}><span class="logo-wrapper"><img src={TampermonkeyLogo} alt="Tampermonkey" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={TampermonkeyLogoOriginal} alt="Tampermonkey" class="custom-logo logo-hover"/></span> Tampermonkey</span>
            <span class="skill-item" class:disabled={!isSkillActive('WebAssembly')}><span class="logo-wrapper"><img src={WebAssemblyLogo} alt="WebAssembly" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={WebAssemblyLogoOriginal} alt="WebAssembly" class="custom-logo logo-hover"/></span> WebAssembly</span>
            <span class="skill-item" class:disabled={!isSkillActive('.NET')}><span class="logo-wrapper"><img src={DotnetLogo} alt=".NET" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={DotnetLogoOriginal} alt=".NET" class="custom-logo logo-hover"/></span> .NET</span>
            <span class="skill-item" class:disabled={!isSkillActive('Node.js')}><span class="logo-wrapper"><img src={NodeJSLogo} alt="Node.js" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={NodeJSLogoOriginal} alt="Node.js" class="custom-logo logo-hover"/></span> Node.js</span>
            <span class="skill-item" class:disabled={!isSkillActive('OpenGL')}><span class="logo-wrapper"><img src={OpenGLLogo} alt="OpenGL" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={OpenGLLogoOriginal} alt="OpenGL" class="custom-logo logo-hover"/></span> OpenGL</span>
            <span class="skill-item" class:disabled={!isSkillActive('OpenMP')}><span class="logo-wrapper"><img src={OpenMPLogo} alt="OpenMP" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={OpenMPLogoOriginal} alt="OpenMP" class="custom-logo logo-hover"/></span> OpenMP</span>
            <span class="skill-item" class:disabled={!isSkillActive('Bootstrap')}><span class="logo-wrapper"><img src={BootstrapLogo} alt="Bootstrap" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={BootstrapLogoOriginal} alt="Bootstrap" class="custom-logo logo-hover"/></span> Bootstrap</span>
            <span class="skill-item" class:disabled={!isSkillActive('jQuery')}><span class="logo-wrapper"><img src={JQueryLogo} alt="jQuery" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={JQueryLogoOriginal} alt="jQuery" class="custom-logo logo-hover"/></span> jQuery</span>
          </div>
        </div>
      </div>

      <div class="skills-card-wide">
        <div class="skills-section">
          <h3 class="heading"><span class="heading-prefix">></span> Vývojová prostředí & nástroje</h3>
          <div class="skill-items">
            <span class="skill-item" class:disabled={!isSkillActive('Visual Studio')}><span class="logo-wrapper"><img src={VisualStudioLogo} alt="Visual Studio" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={VisualStudioLogoOriginal} alt="Visual Studio" class="custom-logo logo-hover"/></span> Visual Studio</span>
            <span class="skill-item" class:disabled={!isSkillActive('Visual Studio Code')}><span class="logo-wrapper"><img src={VisualStudioCodeLogo} alt="Visual Studio Code" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={VisualStudioCodeLogoOriginal} alt="Visual Studio Code" class="custom-logo logo-hover"/></span> Visual Studio Code</span>
            <span class="skill-item" class:disabled={!isSkillActive('IntelliJ IDEA')}><span class="logo-wrapper"><img src={IntelliJIDEALogo} alt="IntelliJ IDEA" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={IntelliJIDEALogoOriginal} alt="IntelliJ IDEA" class="custom-logo logo-hover"/></span> IntelliJ IDEA</span>
            <span class="skill-item" class:disabled={!isSkillActive('SSMS')}><span class="logo-wrapper"><img src={SSMSLogo} alt="SSMS" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={SSMSLogoOriginal} alt="SSMS" class="custom-logo logo-hover"/></span> SSMS</span>
            <span class="skill-item" class:disabled={!isSkillActive('Git')}><span class="logo-wrapper"><img src={GitLogo} alt="Git" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={GitLogoOriginal} alt="Git" class="custom-logo logo-hover"/></span> Git</span>
            <span class="skill-item" class:disabled={!isSkillActive('GNU Make')}><img src={GNUMakeLogo} alt="Make" class="custom-logo logo-default" loading="lazy" decoding="async"/> GNU Make</span>
            <span class="skill-item" class:disabled={!isSkillActive('Vite')}><span class="logo-wrapper"><img src={ViteLogo} alt="Vite" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={ViteLogoOriginal} alt="Vite" class="custom-logo logo-hover"/></span> Vite</span>
            <span class="skill-item" class:disabled={!isSkillActive('npm')}><span class="logo-wrapper"><img src={NpmLogo} alt="npm" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={NpmLogoOriginal} alt="npm" class="custom-logo logo-hover"/></span> npm</span>
            <span class="skill-item" class:disabled={!isSkillActive('Maven')}><span class="logo-wrapper"><img src={MavenLogo} alt="Maven" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={MavenLogoOriginal} alt="Maven" class="custom-logo logo-hover"/></span> Maven</span>
            <span class="skill-item" class:disabled={!isSkillActive('Gradle')}><span class="logo-wrapper"><img src={GradleLogo} alt="Gradle" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={GradleLogoOriginal} alt="Gradle" class="custom-logo logo-hover"/></span> Gradle</span>
            <span class="skill-item" class:disabled={!isSkillActive('SWIG')}><img src={SwigLogo} alt="SWIG" class="custom-logo logo-default" loading="lazy" decoding="async"/> SWIG</span>
            <span class="skill-item" class:disabled={!isSkillActive('Emscripten')}><span class="logo-wrapper"><img src={EmscriptenLogo} alt="Emscripten" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={EmscriptenLogoOriginal} alt="Emscripten" class="custom-logo logo-hover"/></span> Emscripten</span>
            <span class="skill-item" class:disabled={!isSkillActive('GitHub Actions')}><span class="logo-wrapper"><img src={GitHubActionsLogo} alt="GitHub Actions" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={GitHubActionsLogoOriginal} alt="GitHub Actions" class="custom-logo logo-hover"/></span> GitHub Actions</span>
            <span class="skill-item" class:disabled={!isSkillActive('Dependabot')}><span class="logo-wrapper"><img src={DependabotLogo} alt="Dependabot" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={DependabotLogoOriginal} alt="Dependabot" class="custom-logo logo-hover"/></span> Dependabot</span>
            <span class="skill-item" class:disabled={!isSkillActive('Doxygen')}><span class="logo-wrapper"><img src={DoxygenLogo} alt="Doxygen" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={DoxygenLogoOriginal} alt="Doxygen" class="custom-logo logo-hover"/></span> Doxygen</span>
            <span class="skill-item" class:disabled={!isSkillActive('SonarQube')}><span class="logo-wrapper"><img src={SonarQubeLogo} alt="SonarQube" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={SonarQubeLogoOriginal} alt="SonarQube" class="custom-logo logo-hover"/></span> SonarQube</span>
            <span class="skill-item" class:disabled={!isSkillActive('Semgrep')}><span class="logo-wrapper"><img src={SemgrepLogo} alt="Semgrep" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={SemgrepLogoOriginal} alt="Semgrep" class="custom-logo logo-hover"/></span> Semgrep</span>
            <span class="skill-item" class:disabled={!isSkillActive('ESLint')}><span class="logo-wrapper"><img src={ESLintLogo} alt="ESLint" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={ESLintLogoOriginal} alt="ESLint" class="custom-logo logo-hover"/></span> ESLint</span>
            <span class="skill-item" class:disabled={!isSkillActive('Prettier')}><span class="logo-wrapper"><img src={PrettierLogo} alt="Prettier" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={PrettierLogoOriginal} alt="Prettier" class="custom-logo logo-hover"/></span> Prettier</span>
            <span class="skill-item" class:disabled={!isSkillActive('JUnit')}><span class="logo-wrapper"><img src={JUnitLogo} alt="JUnit" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={JUnitLogoOriginal} alt="JUnit" class="custom-logo logo-hover"/></span> JUnit</span>
            <span class="skill-item" class:disabled={!isSkillActive('Postman')}><span class="logo-wrapper"><img src={PostmanLogo} alt="Postman" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={PostmanLogoOriginal} alt="Postman" class="custom-logo logo-hover"/></span> Postman</span>
            <span class="skill-item" class:disabled={!isSkillActive('esbuild')}><span class="logo-wrapper"><img src={EsbuildLogo} alt="esbuild" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={EsbuildLogoOriginal} alt="esbuild" class="custom-logo logo-hover"/></span> esbuild</span>
            <span class="skill-item" class:disabled={!isSkillActive('PurgeCSS')}><img src={PurgeCSSLogo} alt="PurgeCSS" class="custom-logo logo-default" loading="lazy" decoding="async"/> PurgeCSS</span>
            <span class="skill-item" class:disabled={!isSkillActive('SVGO')}><span class="logo-wrapper"><img src={SVGOLogo} alt="SVGO" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={SVGOLogoOriginal} alt="SVGO" class="custom-logo logo-hover"/></span> SVGO</span>
            <span class="skill-item" class:disabled={!isSkillActive('PuTTY')}><span class="logo-wrapper"><img src={PuttyLogo} alt="PuTTY" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={PuttyLogoOriginal} alt="PuTTY" class="custom-logo logo-hover"/></span> PuTTY</span>
            <span class="skill-item" class:disabled={!isSkillActive('Packet Tracer')}><span class="logo-wrapper"><img src={PacketTracerLogo} alt="Packet Tracer" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={PacketTracerLogoOriginal} alt="Packet Tracer" class="custom-logo logo-hover"/></span> Packet Tracer</span>
            <span class="skill-item" class:disabled={!isSkillActive('Visual Paradigm')}><span class="logo-wrapper"><img src={VisualParadigmLogo} alt="Visual Paradigm" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={VisualParadigmLogoOriginal} alt="Visual Paradigm" class="custom-logo logo-hover"/></span> Visual Paradigm</span>
            <span class="skill-item" class:disabled={!isSkillActive('Scene Builder')}><span class="logo-wrapper"><img src={SceneBuilderLogo} alt="Scene Builder" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={SceneBuilderLogoOriginal} alt="Scene Builder" class="custom-logo logo-hover"/></span> Scene Builder</span>
          </div>
        </div>
      </div>

      <div class="skills-card-wide">
        <div class="skills-section">
          <h3 class="heading"><span class="heading-prefix">></span> Operační systémy & platformy</h3>
          <div class="skill-items">
            <span class="skill-item" class:disabled={!isSkillActive('Windows')}><span class="logo-wrapper"><img src={WindowsLogo} alt="Windows" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={WindowsLogoOriginal} alt="Windows" class="custom-logo logo-hover"/></span> Windows</span>
            <span class="skill-item" class:disabled={!isSkillActive('Linux')}><span class="logo-wrapper"><img src={LinuxLogo} alt="Linux" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={LinuxLogoOriginal} alt="Linux" class="custom-logo logo-hover"/></span> Linux</span>
            <span class="skill-item" class:disabled={!isSkillActive('Android')}><span class="logo-wrapper"><img src={AndroidLogo} alt="Android" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={AndroidLogoOriginal} alt="Android" class="custom-logo logo-hover"/></span> Android</span>
            <span class="skill-item" class:disabled={!isSkillActive('GitHub')}><span class="logo-wrapper"><img src={GitHubLogo} alt="GitHub" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={GitHubLogoOriginal} alt="GitHub" class="custom-logo logo-hover"/></span> GitHub</span>
            <span class="skill-item" class:disabled={!isSkillActive('GitLab')}><span class="logo-wrapper"><img src={GitLabLogo} alt="GitLab" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={GitLabLogoOriginal} alt="GitLab" class="custom-logo logo-hover"/></span> GitLab</span>
            <span class="skill-item" class:disabled={!isSkillActive('Cloudflare')}><span class="logo-wrapper"><img src={CloudflareLogo} alt="Cloudflare" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={CloudflareLogoOriginal} alt="Cloudflare" class="custom-logo logo-hover"/></span> Cloudflare</span>
            <span class="skill-item" class:disabled={!isSkillActive('Netlify')}><span class="logo-wrapper"><img src={NetlifyLogo} alt="Netlify" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={NetlifyLogoOriginal} alt="Netlify" class="custom-logo logo-hover"/></span> Netlify</span>
            <span class="skill-item" class:disabled={!isSkillActive('Render')}><img src={RenderLogo} alt="Render" class="custom-logo logo-default" loading="lazy" decoding="async"/> Render</span>
            <span class="skill-item" class:disabled={!isSkillActive('Neon')}><span class="logo-wrapper"><img src={NeonLogo} alt="Neon" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={NeonLogoOriginal} alt="Neon" class="custom-logo logo-hover"/></span> Neon</span>
            <span class="skill-item" class:disabled={!isSkillActive('Formspree')}><span class="logo-wrapper"><img src={FormspreeLogo} alt="Formspree" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={FormspreeLogoOriginal} alt="Formspree" class="custom-logo logo-hover"/></span> Formspree</span>
            <span class="skill-item" class:disabled={!isSkillActive('Web3Forms')}><span class="logo-wrapper"><img src={Web3FormsLogo} alt="Web3Forms" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={Web3FormsLogoOriginal} alt="Web3Forms" class="custom-logo logo-hover"/></span> Web3Forms</span>
            <span class="skill-item" class:disabled={!isSkillActive('Make')}><span class="logo-wrapper"><img src={MakeLogo} alt="Make" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={MakeLogoOriginal} alt="Make" class="custom-logo logo-hover"/></span> Make</span>
            <span class="skill-item" class:disabled={!isSkillActive('ntfy')}><span class="logo-wrapper"><img src={NtfyLogo} alt="ntfy" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={NtfyLogoOriginal} alt="ntfy" class="custom-logo logo-hover"/></span> ntfy</span>
            <span class="skill-item" class:disabled={!isSkillActive('AWT')}><span class="logo-wrapper"><img src={AWTLogo} alt="AWT" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={AWTLogoOriginal} alt="AWT" class="custom-logo logo-hover"/></span> AWT</span>
            <span class="skill-item" class:disabled={!isSkillActive('hCaptcha')}><span class="logo-wrapper"><img src={HCaptchaLogo} alt="hCaptcha" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={HCaptchaLogoOriginal} alt="hCaptcha" class="custom-logo logo-hover"/></span> hCaptcha</span>
            <span class="skill-item" class:disabled={!isSkillActive('Shizuku')}><span class="logo-wrapper"><img src={ShizukuLogo} alt="Shizuku" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={ShizukuLogoOriginal} alt="Shizuku" class="custom-logo logo-hover"/></span> Shizuku</span>
            <span class="skill-item" class:disabled={!isSkillActive('Docker')}><span class="logo-wrapper"><img src={DockerLogo} alt="Docker" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={DockerLogoOriginal} alt="Docker" class="custom-logo logo-hover"/></span> Docker</span>
            <span class="skill-item" class:disabled={!isSkillActive('VirtualBox')}><span class="logo-wrapper"><img src={VirtualBoxLogo} alt="VirtualBox" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={VirtualBoxLogoOriginal} alt="VirtualBox" class="custom-logo logo-hover"/></span> VirtualBox</span>
            <span class="skill-item" class:disabled={!isSkillActive('VMware')}><span class="logo-wrapper"><img src={VmwareLogo} alt="VMware" class="custom-logo logo-default" loading="lazy" decoding="async"/><img src={VmwareLogoOriginal} alt="VMware" class="custom-logo logo-hover"/></span> VMware</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>