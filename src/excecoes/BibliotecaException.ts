export class BibliotecaException extends Error {
  constructor(message: string) {
    super(message);
    this.name = "BibliotecaException";
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
