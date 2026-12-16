<?php

namespace App\Services;

use App\Models\Student;

class StudentService
{
    public function findAll()
    {
        return Student::all();
    }

    public function findByCode(string $code)
    {
        return Student::where(
            'student_code',
            $code
        )->firstOrFail();
    }

    public function findByIdentity(string $identity)
    {
        return Student::where(
            'identity_number',
            $identity
        )->get();
    }

    public function findActive()
    {
        return Student::where(
            'academic_status',
            1
        )->get();
    }

    public function verifyEnrollment(string $code)
    {
        $student = $this->findByCode($code);

        return [
            'student_code' => $student->student_code,
            'academic_status' => $student->academic_status,
            'is_valid' => $student->academic_status === 1,
        ];
    }
}