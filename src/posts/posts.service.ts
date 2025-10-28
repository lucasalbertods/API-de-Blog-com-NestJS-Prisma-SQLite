// src/posts/posts.service.ts
import { Injectable } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client'; 
@Injectable()
export class PostsService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: CreatePostDto) {
    return this.prisma.post.create({
      data,
    });
  }

  findAll(authorId?: number, date?: string, sort?: string) {
    const dateFilter = date
      ? {
          gte: new Date(date),
          lt: new Date(`${date}T23:59:59.999Z`),
        }
      : undefined;

    const sortOrder: Prisma.SortOrder =
      sort?.toLowerCase() === 'asc' ? 'asc' : 'desc';

    const orderBy = {
      publishedAt: sortOrder,
    };

    return this.prisma.post.findMany({
      where: {
        authorId: authorId ? Number(authorId) : undefined,
        publishedAt: dateFilter,
      },
      orderBy,
      include: {
        author: {
          select: {
            user: {
              select: {
                name: true,
              },
            },
          },
        },
      },
    });
  }

  update(id: number, data: UpdatePostDto) {
    return this.prisma.post.update({
      where: { id },
      data,
    });
  }

  findOne(id: number) {
    return this.prisma.post.findUnique({
      where: { id },
      include: { author: true },
    });
  }

  remove(id: number) {
    return this.prisma.post.delete({
      where: { id },
    });
  }
}