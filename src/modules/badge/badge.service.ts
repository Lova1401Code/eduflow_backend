import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../infrastructure/mock/mock-database.service';
import { NotFoundError } from '../../common/domain/domain-error';

@Injectable()
export class BadgeService {
  constructor(private readonly db: MockDatabaseService) {}

  getStudentBadge(studentId: string) {
    const student = this.db.students.find((s) => s.id === studentId);
    if (!student) throw new NotFoundError('Élève introuvable');
    const klass = this.db.classes.find((c) => c.id === student.classId);
    const school = this.db.school;

    const qrPayload = {
      type: 'student',
      id: student.id,
      matricule: student.matricule,
      name: `${student.firstName} ${student.lastName}`,
      classId: student.classId,
      className: klass?.name || null,
    };

    return {
      role: 'student',
      schoolName: school.name,
      schoolShortName: school.shortName,
      photo: student.photo,
      fullName: `${student.firstName} ${student.lastName}`,
      lines: [
        { label: 'Matricule', value: student.matricule },
        { label: 'Classe', value: klass?.name || '—' },
        { label: 'Statut', value: student.status || '—' },
      ],
      qrValue: JSON.stringify(qrPayload),
      accent: 'sky',
    };
  }

  getTeacherBadge(teacherId: string) {
    const teacher = this.db.teachers.find((t) => t.id === teacherId);
    if (!teacher) throw new NotFoundError('Enseignant introuvable');
    const subjects = this.db.subjects;
    const school = this.db.school;
    const byId = Object.fromEntries(subjects.map((s) => [s.id, s]));
    const subjectNames = (teacher.subjectIds || [])
      .map((id: string) => byId[id]?.name)
      .filter(Boolean);

    const qrPayload = {
      type: 'teacher',
      id: teacher.id,
      name: `${teacher.firstName} ${teacher.lastName}`,
      email: teacher.email,
      subjectIds: teacher.subjectIds || [],
    };

    return {
      role: 'teacher',
      schoolName: school.name,
      schoolShortName: school.shortName,
      photo: teacher.photo,
      fullName: `${teacher.firstName} ${teacher.lastName}`,
      lines: [
        { label: 'Email', value: teacher.email },
        { label: 'Téléphone', value: teacher.phone || '—' },
        { label: 'Matières', value: subjectNames.length ? subjectNames.join(', ') : '—' },
      ],
      qrValue: JSON.stringify(qrPayload),
      accent: 'violet',
    };
  }
}