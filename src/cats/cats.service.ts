import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCatDto } from './dto/create-cat.dto';
import type { UpdateCatDto } from './dto/update-cat.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CatsService {
  constructor(private prisma: PrismaService) {}
  private cats: (CreateCatDto & { id: number })[] = [];

  create(dto: CreateCatDto) {
    return this.prisma.cat.create({ data: dto });
  }

  async findOne(id: number) {
    const cat = await this.prisma.cat.findUnique({ where: { id } });
    if (!cat) throw new NotFoundException('Cat not found');
    return cat;
  }
  findAll() {
    const cats = this.prisma.cat.findMany();
    return cats;
  }

  update(id: number, dto: UpdateCatDto) {
    return this.prisma.cat.update({
      where: { id },
      data: dto,
    });
  }

  remove(id: number) {
    const idx = this.cats.findIndex((cat) => cat.id === id);
    if (idx === -1) throw new NotFoundException(`Cat with id ${id} not found`);
    const removedCat = this.cats.splice(idx, 1);
    return removedCat[0];
  }
}
