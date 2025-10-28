import { Injectable } from '@nestjs/common';
import { CreateAuthorDto } from './dto/create-author.dto';
import { UpdateAuthorDto } from './dto/update-author.dto';
import { PrismaService } from '../prisma/prisma.service'; 
@Injectable()
export class AuthorsService {
   constructor(private readonly prisma: PrismaService) {}

  create(data: CreateAuthorDto) {
        return this.prisma.author.create({
      data,
    });
  }

  findAll() {
        return this.prisma.author.findMany({
      include: {
        user: {
          select: {
            name: true, 
          },
        },
      },
    });
  }

   update(id: number, data: UpdateAuthorDto) {
    return this.prisma.author.update({
      where: { id },
      data,
    });
  }

    findOne(id: number) {
    return this.prisma.author.findUnique({
      where: { id },
      include: { user: true }, 
    });
  }

  remove(id: number) {
    return this.prisma.author.delete({
      where: { id },
    });
  }
}