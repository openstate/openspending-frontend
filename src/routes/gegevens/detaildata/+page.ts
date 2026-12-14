import { apiPythonGet } from '../../../utils'

export type DetailDataBron = {
  Source: string;
  Slug: string;
  SourceType: string;
  Jaren: number[];
  Workspaces: string[];
}

export async function load({ data }) {
  const session = data.session
  const bronnen: Array<DetailDataBron> =
    await apiPythonGet('/detaildata/overzicht', session.Token)
      .then(res => res.json())
  const gemeenteBronnen = { sourceType: 'Gemeenten', bronnen: bronnen.filter(b => b.SourceType == 'Gemeenten')}
  const provincieBronnen = { sourceType: 'Provincies', bronnen: bronnen.filter(b => b.SourceType == 'Provincies')}
  const waterschapBronnen = { sourceType: 'Waterschappen', bronnen: bronnen.filter(b => b.SourceType == 'Waterschappen')}
  const gemeenschappelijkeRegelingenBronnen = { sourceType: 'GemeenschappelijkeRegelingen', bronnen: bronnen.filter(b => b.SourceType == 'GemeenschappelijkeRegelingen')}
  return {
    gemeenteBronnen,
    provincieBronnen,
    waterschapBronnen,
    gemeenschappelijkeRegelingenBronnen,
    aantalBronnen: gemeenteBronnen.bronnen.length + provincieBronnen.bronnen.length + waterschapBronnen.bronnen.length + gemeenschappelijkeRegelingenBronnen.bronnen.length }
}