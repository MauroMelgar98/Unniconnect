<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\StudentService;

class StudentController extends Controller
{
    public function __construct(
        private StudentService $studentService
    ) {}

    public function index()
    {
        return response()->json(
            $this->studentService->findAll()
        );
    }

    public function show(string $code)
    {
        return response()->json(
            $this->studentService->findByCode($code)
        );
    }

    public function findByIdentity(string $identity)
    {
        return response()->json(
            $this->studentService->findByIdentity($identity)
        );
    }

    public function active()
    {
        return response()->json(
            $this->studentService->findActive()
        );
    }

    public function verify(string $code)
    {
        return response()->json(
            $this->studentService->verifyEnrollment($code)
        );
    }
}