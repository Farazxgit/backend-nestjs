import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ProductService } from './product.service';
import { AuthGuard } from 'src/guards/auth/auth.guard';

@Controller('product')
export class ProductController {
    constructor(private readonly productservice: ProductService){}

    @Get()
    @UseGuards(AuthGuard)
    getProducts(){
        return this.productservice.getAllProducts();
    }
    @Get(':id')
    getProduct(@Param('id') id : string){
        return this.productservice.getProductbyId(Number(id));   
    }
    @Get('byname/:name')
    getProductname(@Param('name') name : string){
        return this.productservice.getProductbyName((name))
    }
    @Get('by-price/:price')
    getProductPrice(@Param('price') price : string){
        return this.productservice.getProductbyPrice(Number(price))
    }
}

