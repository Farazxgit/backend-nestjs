import { Controller, Get } from '@nestjs/common';

@Controller('user') // Decorator  
export class UserController {
    // controller type ki class hai 
    @Get()
    getUser(){
        return 'User data fetched successfully!!'
    }
}
