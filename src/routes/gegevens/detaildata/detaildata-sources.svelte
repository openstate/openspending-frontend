<script lang="ts">
	import type { DetailDataBron } from "./+page";

  export let source: { sourceType: string, bronnen: DetailDataBron[] }
</script>
<div class="com-sm-12 col-md-12 col-lg-9 mb-5">
  <h2>{source.sourceType}</h2>
  <table class="table table-hover caption-top table-bordered">
    <thead>
      <tr>
        <th scope="col">Naam</th>
        <th scope="col">Jaren</th>
      </tr>
    </thead>
    <tbody>
      {#each source.bronnen as bron}
      <tr>
        <!-- <td><a href="/gegevens/${bron.SourceType}/{bron.Slug}">{bron.Source}</a></td> -->
        <td>{bron.Source}</td>
        <td>{@html bron.Jaren.map((jaar) => { return `<a href="/gegevens/${bron.SourceType}/details/${bron.Slug}/${jaar}">${jaar}</a>`}).join(', ')}</td>
      </tr>
      {/each}
    </tbody>
  </table>
</div>


