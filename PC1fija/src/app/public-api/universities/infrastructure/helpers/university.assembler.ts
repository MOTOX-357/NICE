import { UniversityResource } from '../model/university-resource';
import { University } from '../../domain/model/university.entity';

/**
 * @summary Assembler to transform UniversityResource to University Entity
 * @author Alexander Chocce
 */
export class UniversityAssembler {
  static toEntityFromResource(resource: UniversityResource): University {
    return new University(
      resource.name,
      resource.web_pages[0],
      resource['state-province'] || 'N/A',
      resource.domains,
      `https://logo.dev/${resource.domains[0]}?format=jpg&size=100`
    );
  }
}
