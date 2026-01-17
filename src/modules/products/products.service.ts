import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from './schema/product.schema';
import { CreateProductDto } from './dto/products.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  async create(createProductDto: CreateProductDto, userId: string): Promise<Product> {
    const createdProduct = new this.productModel({
      ...createProductDto,
      ownedUser: userId, // Token'dan gelen kullanıcı ID'sini atıyoruz
    });
    return createdProduct.save();
  }

  async findAll(userId: string) {
    // Sadece bu kullanıcıya ait olan ürünleri filtreleyerek getiriyoruz
    return this.productModel.find({ ownedUser: userId } as any).populate('ownedUser', '-password').exec();
  }


}
