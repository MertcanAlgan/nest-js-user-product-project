import { Controller, Post, Body, UseGuards, Request, Get } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/products.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @UseGuards(AuthGuard('jwt')) 
  @Post("/save-product")
  async create(@Body() createProductDto: CreateProductDto, @Request() req) {
    // JwtStrategy üzerinden dönen validate nesnesi req.user'a atanır.
    // O nesne { userId, email } yapısındaydı.
    return this.productsService.create(createProductDto, req.user.userId);
  }

  @UseGuards(AuthGuard('jwt')) 
  @Get("/all-products")
  async findAll(@Request() req) {
    return this.productsService.findAll(req.user.userId);
  }

}
