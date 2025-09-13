import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Inject,
  Param,
  ParseIntPipe,
  Post,
  Query,
  Req,
  Res,
  UseGuards,
  UsePipes,
} from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto, createBookSchema } from './dto/create-book.dto';
import { Request, Response } from 'express';
import { RolesGuard } from 'src/roles/roles.guard';
import { LowercasePipe } from 'src/lowercase/lowercase.pipe';
import { ZodValidationPipe } from 'src/zod-validation/zod-validation.pipe';
import { DatabaseService } from 'src/database/database.service';

// @UseFilters(ZodValidationFilter)
@Controller('books')
export class BooksController {
  constructor(
    @Inject('books-service')
    private readonly booksService: BooksService,
    private readonly databaseService: DatabaseService,
  ) {}

  @Get()
  async getBooks(): Promise<string> {
    console.log('Mulai mengambil data...');
    const data = await this.booksService.getBooks();
    console.log('Selesai mengambil data...');
    return data;
  }

  @Get('popular')
  getPopularBooks(): string {
    return 'This method return popular books';
  }

  // @Post()
  // createBook(@Req() request: Request): string {
  //   console.log(request.body);
  //   return 'This method create new book';
  // }

  @UsePipes(new ZodValidationPipe(createBookSchema))
  @Post()
  createBook(@Body() body: CreateBookDto): string {
    console.log(body);
    return `This method create new book with title: ${body.title}`;
  }

  @Get('search')
  searchBooks(
    @Query('title', LowercasePipe) title?: string,
    @Query('author', LowercasePipe) author?: string,
  ): string {
    return `This method search books with title: ${title} and author: ${author}`;
  }

  @Get('get-cookie')
  getCookie(@Req() req: Request) {
    return {
      myCookie: req.cookies['myCookie'] as string,
    };
  }

  @Get('set-cookie')
  setCookie(@Res({ passthrough: true }) res: Response) {
    res.cookie('myCookie', 'Ini adalah cookie saya di update', {
      maxAge: 300000,
    });

    return { message: 'Cookie berhasil diset' };
  }

  @UseGuards(RolesGuard)
  @Get('admin')
  getAdminBooks(): string {
    return 'This method return admin books';
  }

  @Get('connection')
  getConnection() {
    return this.databaseService.getConnection();
  }

  // @Get(':id')
  // getBookById(@Param() params: { id: string }): string {
  //   return `This method return book with id: ${params.id}`;
  // }

  @Get(':id')
  getBookById(
    @Param(
      'id',
      new ParseIntPipe({ errorHttpStatusCode: HttpStatus.BAD_REQUEST }),
    )
    id: number,
  ): string {
    console.log(typeof id);
    return `This method return book with id: ${id}`;
  }
}
