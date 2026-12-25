<svelte:head>
  <title>MK | Projekty: přehled s ukázkami</title>
</svelte:head>

<script lang="ts">
  import { ExternalLinkIcon, ArrowUpIcon, ArrowDownIcon, DatabaseIcon, CubeIcon, PacmanIcon, BookOpenIcon, SquaresIntersectIcon, GemIcon, FilmIcon, PingPongIcon, IdCardIcon, ActivityIcon, BroomIcon, ChartScatterIcon, ShieldIcon,
    DatabaseIconOriginal, CubeIconOriginal, PacmanIconOriginal, BookOpenIconOriginal, SquaresIntersectIconOriginal, GemIconOriginal, FilmIconOriginal, PingPongIconOriginal, IdCardIconOriginal, ActivityIconOriginal, BroomIconOriginal, ChartScatterIconOriginal, ShieldIconOriginal } from '$lib/assets/icons';
  import { TabPanelScrollbar } from '$lib/components';
  import { marked } from 'marked';
  import { gfmAlert } from 'marked-gfm-alert';
  import { onMount } from 'svelte';
  import 'marked-gfm-alert/alert.css';
  import '$lib/styles/projects.css';

  marked.use(gfmAlert());

  let projects = [
    { label: 'Data Collection Generator', icon: DatabaseIcon, iconOriginal: DatabaseIconOriginal, repoUrl: 'https://github.com/mk-forge/data-collection-generator', readmeUrl: 'https://raw.githubusercontent.com/mk-forge/data-collection-generator/main/README.md', isFork: false },
    { label: 'E-Learning Platform', icon: BookOpenIcon, iconOriginal: BookOpenIconOriginal, repoUrl: 'https://github.com/mk-forge/e-learning-platform', readmeUrl: 'https://raw.githubusercontent.com/mk-forge/e-learning-platform/main/README.md', isFork: false },
    { label: 'RenderForge', icon: CubeIcon, iconOriginal: CubeIconOriginal, repoUrl: 'https://github.com/mk-forge/render-forge', readmeUrl: 'https://raw.githubusercontent.com/mk-forge/render-forge/main/README.md', isFork: false },
    { label: 'Portfolio', icon: IdCardIcon, iconOriginal: IdCardIconOriginal, repoUrl: 'https://github.com/mk-forge/portfolio', readmeUrl: 'https://raw.githubusercontent.com/mk-forge/portfolio/main/README.md', isFork: false },
    { label: 'PAC-XON', icon: PacmanIcon, iconOriginal: PacmanIconOriginal, repoUrl: 'https://github.com/mk-forge/pac-xon', readmeUrl: 'https://raw.githubusercontent.com/mk-forge/pac-xon/main/README.md', isFork: false },
    { label: 'PrivateForge', icon: ShieldIcon, iconOriginal: ShieldIconOriginal, repoUrl: 'https://github.com/mk-forge/private-forge', readmeUrl: 'https://raw.githubusercontent.com/mk-forge/private-forge/main/README.md', isFork: false },
    { label: 'KNN Classifier', icon: ChartScatterIcon, iconOriginal: ChartScatterIconOriginal, repoUrl: 'https://github.com/mk-forge/knn-classifier', readmeUrl: 'https://raw.githubusercontent.com/mk-forge/knn-classifier/main/README.md', isFork: false },
    { label: 'Set Intersection', icon: SquaresIntersectIcon, iconOriginal: SquaresIntersectIconOriginal, repoUrl: 'https://github.com/mk-forge/set-intersection', readmeUrl: 'https://raw.githubusercontent.com/mk-forge/set-intersection/main/README.md', isFork: false },
    { label: 'Table Tennis Manager', icon: PingPongIcon, iconOriginal: PingPongIconOriginal, repoUrl: 'https://github.com/mk-forge/table-tennis-manager', readmeUrl: 'https://raw.githubusercontent.com/mk-forge/table-tennis-manager/main/README.md', isFork: false },
    { label: 'Minecraft Gems Mod', icon: GemIcon, iconOriginal: GemIconOriginal, repoUrl: 'https://github.com/mk-forge/minecraft-gems-mod', readmeUrl: 'https://raw.githubusercontent.com/mk-forge/minecraft-gems-mod/main/README.md', isFork: false },
    { label: 'ČSFD Extended', icon: FilmIcon, iconOriginal: FilmIconOriginal, repoUrl: 'https://github.com/mk-forge/csfd-extended', readmeUrl: 'https://raw.githubusercontent.com/mk-forge/csfd-extended/main/README.md', isFork: false },
    { label: 'Windows Process Cleaner', icon: BroomIcon, iconOriginal: BroomIconOriginal, repoUrl: 'https://github.com/mk-forge/windows-process-cleaner', readmeUrl: 'https://raw.githubusercontent.com/mk-forge/windows-process-cleaner/main/README.md', isFork: false },
    { label: 'Status Page', icon: ActivityIcon, iconOriginal: ActivityIconOriginal, repoUrl: 'https://github.com/mk-forge/status-page', readmeUrl: 'https://raw.githubusercontent.com/mk-forge/status-page/main/README.md', isFork: true }
  ];

  let activeTab = $state(0);
  let readmes: Record<string, string> = $state({});
  let hydrated = $state(false);
  let tabPanelElement: HTMLDivElement | undefined = $state();
  let tabListElement: HTMLDivElement | undefined = $state();
  let canScrollUp = $state(false);
  let canScrollDown = $state(false);

  onMount(() => {
    hydrated = true;
    updateArrows();

    let observer = new ResizeObserver(updateArrows);
    if (tabListElement) observer.observe(tabListElement);
    return () => observer.disconnect();
  });

  $effect(() => {
    projects.forEach(project => {
      if (readmes[project.repoUrl] == undefined) {
        fetch(project.readmeUrl)
          .then(response => response.text())
          .then(text => {
            readmes[project.repoUrl] = text;
          });
      }
    });
  });

  function updateArrows() {
    if (!tabListElement) return;
    canScrollUp = tabListElement.scrollTop > 1;
    canScrollDown = tabListElement.scrollTop + tabListElement.clientHeight < tabListElement.scrollHeight - 1;
  }

  function scrollTabs(direction: number) {
    tabListElement?.scrollBy({ top: direction * tabListElement.clientHeight, behavior: 'smooth' });
  }

  function openLinksInNewTab() {
    let links = document.querySelectorAll('.project-content a');
    links.forEach(link => {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    });
  }

  function replayFadeIn() {
    if (!tabPanelElement) return;
    tabPanelElement.classList.remove('fade-in');
    void tabPanelElement.offsetWidth;
    tabPanelElement.classList.add('fade-in');
  }

  function capitalizeAlertTitles() {
    document.querySelectorAll<HTMLElement>('.markdown-alert-title').forEach(element => {
      let svgImage = element.querySelector('svg');
      let titleText = element.textContent.trim();

      if (titleText) {
        let capitalizedText = titleText.charAt(0).toUpperCase() + titleText.slice(1).toLowerCase();
        element.innerText = '';
        if (svgImage) element.appendChild(svgImage);
        element.appendChild(document.createTextNode(capitalizedText));
      }
    });
  }

  function shortenAlertLines() {
    document.querySelectorAll<HTMLElement>('.markdown-alert').forEach(alert => {
      alert.style.setProperty('padding-block', '0.5rem');
      alert.style.setProperty('border-left-width', '4px');

      let firstElement = alert.firstElementChild as HTMLElement | null;
      let lastElement = alert.lastElementChild as HTMLElement | null;
      firstElement?.style.setProperty('margin-top', '0');
      lastElement?.style.setProperty('margin-bottom', '0');
    });
  }

  $effect(() => {
    let url = projects[activeTab].repoUrl;
    let loaded = readmes[url] != undefined;
    replayFadeIn();
    
    if (loaded) {
      setTimeout(() => {
        openLinksInNewTab();
        capitalizeAlertTitles();
        shortenAlertLines();
      }, 0);
    }
  });
</script>

<div class="page" class:hydrated>
  <div class="projects-page">
    <h1 class="heading"><span class="heading-prefix">></span> Projekty</h1>
    <p class="subtitle">Zde najdete přehled mých projektů.</p>
    <div class="info-box">
      <img src="/info.png" alt=""/>
      <span>Kliknutím na záložku se zobrazí podrobný popis včetně technologií. Odkaz na GitHub repozitář najdete na pravém kraji záložek projektů.</span>
    </div>

    <div class="tabs-container">
      <div class="tab-list-wrapper">
        <div class="tab-list" bind:this={tabListElement} onscroll={updateArrows}>
          {#each projects as project, i}
            <button type="button" class="tab" class:active={activeTab == i} onclick={() => activeTab = i}>
              <span class="tab-icon-wrapper">
                <img src={project.icon} alt="" class="tab-icon tab-icon-mono"/>
                <img src={project.iconOriginal} alt="" class="tab-icon tab-icon-color"/>
              </span>
              <span>{project.label} {#if project.isFork}<span class="tag">FORK</span>{/if}</span>
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" class="repo-link-btn" title="Otevřít repozitář" onclick={(e) => e.stopPropagation()} tabindex="-1">
                <img src={ExternalLinkIcon} alt="" class="tab-icon repo-icon"/>
              </a>
            </button>
          {/each}
        </div>

        <button type="button" class="scroll-arrow up" class:visible={canScrollUp} onclick={() => scrollTabs(-1)} tabindex="-1">
          <img src={ArrowUpIcon} alt=""/>
        </button>
        <button type="button" class="scroll-arrow down" class:visible={canScrollDown} onclick={() => scrollTabs(1)} tabindex="-1">
          <img src={ArrowDownIcon} alt=""/>
        </button>
      </div>

      <TabPanelScrollbar>
        <div class="tab-panel" bind:this={tabPanelElement}>
          <div class="project-content">
            {#if readmes[projects[activeTab].repoUrl] != undefined}
              {@html marked(readmes[projects[activeTab].repoUrl])}
            {:else}
              <div class="loading">
                <span class="loading-spinner"></span>
                <span>Načítám…</span>
              </div>
            {/if}
          </div>
        </div>
      </TabPanelScrollbar>
    </div>
  </div>
</div>