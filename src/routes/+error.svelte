<script lang="ts">
  import { page } from '$app/state';
  import '$lib/styles/error.css';

  let isNotFound = $derived(page.status == 404);
  let titleSuffix = $derived(isNotFound ? 'stránka nenalezena' : 'něco se pokazilo');
  let bodyMessage = $derived(isNotFound ? 'Tato stránka neexistuje.' : 'Na serveru došlo k chybě.');
</script>

<svelte:head>
  <title>MK | Chyba {page.status}: {titleSuffix}</title>
  <meta name="robots" content="noindex"/>
</svelte:head>

<div class="page">
  <div class="error-page">
    <div class="error-card">
      <h1 class="heading error-heading"><span class="heading-prefix">&gt;</span> Chyba {page.status}</h1>
      <p class="error-description">{bodyMessage}</p>
      <a href="/" class="error-link">Domů</a>
    </div>
  </div>
</div>