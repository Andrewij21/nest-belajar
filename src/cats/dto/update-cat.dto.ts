// src/cats/dto/update-cat.dto.ts
import { PartialType } from '@nestjs/mapped-types'; // penting: ini
import { CreateCatDto } from './create-cat.dto';

export class UpdateCatDto extends PartialType(CreateCatDto) {}
