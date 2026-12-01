export class Collection<T> {
  private items: T[];

  constructor(items: T[]) {
    this.items = [...items];
  }

  public getAll(): T[] {
    return [...this.items];
  }

  public getItem(index: number): T | undefined {
    return this.items[index];
  }

  public clear(): void {
    this.items = [];
  }

  public removeItem(index: number): boolean {
    if (!Number.isInteger(index) || index < 0 || index >= this.items.length) {
      return false;
    }

    this.items.splice(index, 1);
    return true;
  }

  public replaceItem(index: number, item: T): boolean {
    if (!Number.isInteger(index) || index < 0 || index >= this.items.length) {
      return false;
    }

    this.items[index] = item;
    return true;
  }
}
