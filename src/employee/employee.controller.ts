import { Controller, Get, Param } from '@nestjs/common';
import { EmployeeService } from './employee.service';

@Controller('employee')
export class EmployeeController {
    constructor (private readonly employee: EmployeeService){}

    @Get()
    getallEmployee(){
        return this.employee.getEmployee();
    }

    @Get(':id')
    getEmployeeById(@Param('id') id : string){
        return this.employee.getEmployeeById(Number(id))
    }
    @Get('desig/:desig')
    getEmployeeDesig(@Param('desig') desig : string){
        return this.employee.getEmployyeDesig(desig)
    }
}
