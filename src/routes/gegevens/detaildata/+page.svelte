<script lang="ts">
	import DetaildataSources from "./detaildata-sources.svelte";

  export let data
  
</script>
<svelte:head>
	<title>Organisaties met detaildata | Open Spending</title>
	<meta property="og:title" content="Organisaties met detaildata | Open Spending" />
</svelte:head>
<h1>Organisaties met detaildata</h1>
<div class="rows">
  <div class="com-sm-12 col-md-12 col-lg-9">
    <p class="lead">
      Momenteel bevat Open Spending de <em><a href="https://www.rijksoverheid.nl/onderwerpen/financien-gemeenten-en-provincies/uitwisseling-financiele-gegevens-met-sisa-en-iv3/informatie-voor-derden-iv3" target="_blank">Informatie voor Derden</a></em> (Iv3) die organisaties verplicht aanleveren aan het CBS.
      Steeds meer organisaties gaan een stap verder en leveren ook zogenaamde "detaildata" aan. 
      Deze detaildata zorgt voor nog meer financiële transparantie op lokaal niveau en dus jouw eigen leefomgeving.
      Omdat niet alle organisaties nog detaildata aanleveren, kun je op deze pagina zien welke organisaties dat wel al doen.
    </p>
  </div>
  {#if (data.aantalBronnen === 0)}
  <div class="alert alert-info">
    Er is momenteel geen detaildata beschikbaar gesteld. Dat kan binnenkort veranderen, houd deze pagina dus in de gaten. 
    <br>Je kunt jouw gemeente natuurlijk altijd vragen of ze hun Iv3 detaildata aan OpenSpending.nl kunnen aanleveren zodat we die hier ook kunnen publiceren.
  </div>
  {:else}
    {#if data.gemeenteBronnen.bronnen.length > 0}
      <DetaildataSources source={data.gemeenteBronnen} />
    {/if}
    {#if data.provincieBronnen.bronnen.length > 0}
      <DetaildataSources source={data.provincieBronnen} />
    {/if}
    {#if data.waterschapBronnen.bronnen.length > 0}
      <DetaildataSources source={data.waterschapBronnen} />
    {/if}
    {#if data.gemeenschappelijkeRegelingenBronnen.bronnen.length > 0}
      <DetaildataSources source={data.gemeenschappelijkeRegelingenBronnen} />
    {/if}
  {/if}
</div>
