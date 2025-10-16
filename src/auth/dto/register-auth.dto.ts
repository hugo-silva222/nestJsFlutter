import { IsEmail, isEmail, IsNotEmpty, isNotEmpty, IsString, isString, MinLength, minLength } from "class-validator";

export class RegisterAuthDto{
   
    @IsNotEmpty({message:'El nombre no debe de estar vacio'})
    @IsString({message:'El nombre debe de ser texto'})
    name:string;

    @IsNotEmpty({message:'El apellido no debe estar vacio'})
    @IsString({message:'El apellido debe de ser texto'})
    lastname:string;

    @IsNotEmpty()
    @IsString()
    @IsEmail({},{message: 'El email, no es válido'})
    email:string;
   
    @IsNotEmpty({message:'El telefono no debe estar vacio'})
    @IsString({message:'El telefono debe de ser numeros'})
    phone:string;
   
    @IsNotEmpty({message:'La contraseña no debe estar vacia'})
    @IsString({message:'La contraseña debe de ser texto'})
    @MinLength(6,{message:"Minimo 6 caracteres"})
    password:string;
   
    rolesIds:string[];

}