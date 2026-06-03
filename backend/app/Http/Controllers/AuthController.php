<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(Request $request) {
        $fields = $request->validate([
            'name' => 'required|string',
            'email' => 'required|string|unique:users,email',
            'password' => 'required|string|confirmed',
            'phone' => 'nullable|string'
        ]);

        $user = User::create([
            'name' => $fields['name'],
            'email' => $fields['email'],
            'password' => Hash::make($fields['password']),
            'phone' => $fields['phone'],
            'role' => 'client' // Par défaut, tout le monde est client
        ]);

        $token = $user->createToken('myapptoken')->plainTextToken;

        return response([
            'user' => $user,
            'token' => $token
        ], 201);
    }

    public function login(Request $request) {
        $fields = $request->validate([
            'email' => 'required|string',
            'password' => 'required|string'
        ]);

    // Vérifier l'email
    $user = User::where('email', $fields['email'])->first();

    // Vérifier le mot de passe
    if(!$user || !Hash::check($fields['password'], $user->password)) {
        return response([
            'message' => 'Identifiants incorrects'
        ], 401);
    }

    $token = $user->createToken('myapptoken')->plainTextToken;

    return response([
        'user' => $user,
        'token' => $token
    ], 200);
    }

    public function logout(Request $request) {
        auth()->user()->tokens()->delete();

    return [
        'message' => 'Déconnecté'
    ];
}
}