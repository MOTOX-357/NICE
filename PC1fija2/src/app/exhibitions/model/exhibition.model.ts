/**
 * @summary Resource model for an Exhibition.
 * @author Diego Alexander Cabrejos Chocce
 */
export interface Exhibition {
  id: number;
  title: string;
  status: string;
  webUrl: string;
  imageUrl: string;
  galleryTitle: string;
  startDate: string;
  endDate: string;
}

/**
 * @summary Request/Response pattern model for the API response.
 * @author Diego Alexander Cabrejos Chocce
 */
export interface ExhibitionResponse {
  data: any[]; // The raw data array from the API
}

/**
 * @summary Assembler pattern to map raw API data to the Exhibition Resource.
 * @author Diego Alexander Cabrejos Chocce
 */
export class ExhibitionAssembler {
  static toResource(data: any): Exhibition {
    return {
      id: data.id,
      title: data.title,
      status: data.status,
      // La rúbrica pide web_url e image_url, mapeamos a camelCase por convención
      webUrl: data.web_url,
      imageUrl: data.image_url,
      galleryTitle: data.gallery_title,
      startDate: data.aic_start_at,
      endDate: data.aic_end_at
    };
  }
}
