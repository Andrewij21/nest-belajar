import { IsInt, IsString, Min, MinLength, IsNotEmpty } from 'class-validator';

export class CreateCatDto {
  @IsNotEmpty()
  @MinLength(1)
  @IsString()
  name: string;
  @IsInt() @Min(0) age: number;
}
