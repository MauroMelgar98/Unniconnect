<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Student extends Model
{
    protected $fillable = [
        'student_code',
        'identity_number',
        'first_name',
        'last_name',
        'program',
        'academic_level',
        'gpa',
        'academic_status',
    ];

    protected $hidden = [
        'id',
        'created_at',
        'updated_at',
    ];

    protected $casts = [
        'academic_level' => 'integer',
        'gpa' => 'float',
        'academic_status' => 'integer',
    ];
}