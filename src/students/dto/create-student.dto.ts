export class CreateStudentDto {
    nim: string;
    name: string;
    email: string;
    class: string;
    year: number;
    gpa: number;
    status: 'active' | 'graduated' | 'dropout';
}
