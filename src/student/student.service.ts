import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentService {
    private students = [
        {id : 1, name : 'Faraz', age: 22},
        {id : 2, name : 'Basit', age: 21},
        {id : 3, name : 'Umar', age: 23}
    ];

    // get all students

    getStudents(){
        return this.students;
    }

    // get student by id

    getStudentbyId(id : number){
        const student = this.students.find((s)=> s.id === id);
        if(!student) throw new NotFoundException('Student not Found');
        return student;
    }

    // create new student 

    createStudent(data : {name : string, age : number}){
        console.log(data);
        const newStudent = {id : Date.now(), ...data};
        this.students.push(newStudent);
        return newStudent;
    }

    updateStudent(id : number, data : {name: string, age : number}){
        const index = this.students.findIndex((s)=> s.id === id);
        if(index === -1) throw new NotFoundException("Student doesnt exist with this id")
        this.students[index] = {id, ...data}
    }

    updatePartially(id: number, data: Partial<{name : string, age : number}>){
        const student = this.getStudentbyId(id);
        Object.assign(student, data)
        return student;
    }

    delete(id : number){
        const index = this.students.findIndex((s) => s.id == id);
        if(index == -1) throw new NotFoundException('Not found')
        const del = this.students.splice(index, 1);
        return {
            message : 'Deleted successfully',
            del : del[0],
        };
    }
}
