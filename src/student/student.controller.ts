import { Body, Controller, Delete, Get, Param, Post, Put, Patch } from '@nestjs/common';
import { StudentService } from './student.service';

@Controller('student')
export class StudentController {

    constructor(private readonly students : StudentService){}

    @Get()
    getAllStudents(){
        return this.students.getStudents();
    }

    @Get(':id')
    getStudentbyId(@Param('id') id : string){
        return this.students.getStudentbyId(Number(id))
    }

    @Post()
    create(@Body() body : {"name" : string, "age" : number}){
        return this.students.createStudent(body)
    }

    @Put(':id')
    update(@Param('id') id : string , @Body() body : {name: string, age : number}){
        return this.students.updateStudent(Number(id), body)
    }

    @Patch(':id')
    patchUpdate(@Param('id') id : string, @Body() body : Partial<{name : string, age : number}>){
        return this.students.updatePartially(Number(id), body)
    }

    @Delete(':id')
    deleteStudent(@Param('id') id : string){
        return this.students.delete(Number(id));
    }
}
