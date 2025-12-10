// validate the incoming data through dtos

import { IsString, IsInt } from "class-validator";

export class CreateCustomerDto {
    @IsString()
    name : string;
    @IsInt()
    age : number;
}