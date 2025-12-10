import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
    private products = [
        {id : 1 , name : "mobile", price : 20000},
        {id : 2 , name : "laptop", price : 40000},
        {id : 3 , name : "desktop", price : 50000},
    ];
    getAllProducts(){
        return this.products
    }
    getProductbyId(id : number){
        return this.products.find((products)=> products.id == id)
    }
    getProductbyName(name : string){
        return this.products.find((products)=> products.name.toLowerCase() == name.toLowerCase())
    }
     getProductbyPrice(price : number){
        return this.products.find((products)=> products.price == price)
    }
}
