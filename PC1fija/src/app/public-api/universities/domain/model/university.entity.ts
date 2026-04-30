/**
 * @summary University Entity
 * @author Alexander Chocce
 */
export class University {
  constructor(
    public name: string,
    public url: string,
    public province: string,
    public domains: string[],
    public logoUrl: string
  ) {}
}
