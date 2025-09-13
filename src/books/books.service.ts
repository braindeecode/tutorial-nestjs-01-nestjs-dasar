import { Injectable } from '@nestjs/common';

@Injectable()
export class BooksService {
  async getBooks(): Promise<string> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve('This method return all books from service');
      }, 3000);
    });
  }
}
