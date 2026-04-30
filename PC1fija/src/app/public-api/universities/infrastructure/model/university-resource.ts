/**
 * @summary University Resource from Hipo Labs API
 * @author Alexander Chocce
 */
export interface UniversityResource {
  name: string;
  web_pages: string[];
  domains: string[];
  "state-province": string | null;
  country: string;
}
