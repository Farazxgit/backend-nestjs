import { Injectable, Get } from '@nestjs/common';

@Injectable()
export class EmployeeService {
    private employee = [
        {id : 1 , name : "Faraz", designation: "SE"},
        {id : 2 , name : "Subhan", designation: "PSE"},
        {id : 3 , name : "Ahsan", designation: "ASE"},
        {id : 4 , name : "Ahsan", designation: "ASE"},
        {id : 5 , name : "Ahsan", designation: "SQA"},
        {id : 6 , name : "Ahsan", designation: "SQA"},
    ];
    getEmployee(){
        return this.employee
    }
    getEmployeeById(id : number){
        return this.employee.find((employee)=> employee.id == id)
    }
    getEmployyeDesig(desig : string){
        return this.employee.filter((employee)=> employee.designation == desig)
    }

}
