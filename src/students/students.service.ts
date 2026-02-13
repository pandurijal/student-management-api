import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { Student } from './entities/student.entity';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class StudentsService {
  constructor(
    @InjectModel(Student.name) private studentModel: Model<Student>
  ) {}

  async create(createStudentDto: CreateStudentDto) {
    const newStudent = new this.studentModel(createStudentDto);
    return await newStudent.save();
  }

  async findAll() {
    return await this.studentModel.find().exec();
  }

  async findOne(id: string) {
    const student = await this.studentModel.findById(id).exec();

    if(!student) {
      throw new NotFoundException(`Student with id ${id} not found`);
    }

    return student;
  }

  async update(id: string, updateStudentDto: UpdateStudentDto) {
    const updatedStudent = await this.studentModel.findByIdAndUpdate(id, updateStudentDto, { new: true }).exec();

    if (!updatedStudent) {
      throw new NotFoundException(`Student with id ${id} not found`);
    }

    return updatedStudent;
  }

  async remove(id: string) {
    const deletedStudent = await this.studentModel.findByIdAndDelete(id).exec();

    if (!deletedStudent) {
      throw new NotFoundException(`Student with id ${id} not found`);
    }

    return `Student with ID #${id} has been deleted`;
  }
}
