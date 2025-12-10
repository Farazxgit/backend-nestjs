import { Body, Controller,Post, Get } from '@nestjs/common';
import { UppercasePipe } from 'src/common/pipes/uppercase/uppercase.pipe';

@Controller('myname')
export class MynameController {
    @Post('custom')
    trasnformName(@Body('name', new UppercasePipe()) name : string){
        return {message : `Received name ${name}`}
    }

    @Get()
    getName(){
        return this.getName()
    }
}
