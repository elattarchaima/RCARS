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
            'email' => 'required|string|email',
            'password' => 'required|string|confirmed',
        ]);

        $user = User::create([
            'name' => $fields['name'],
            'email' => $fields['email'],
            'password' => Hash::make($fields['password']),
            'role' => 'client',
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
    $users = User::where('email', $fields['email'])->get();

    $authenticatedUser = null;
    foreach ($users as $user) {
        if (Hash::check($fields['password'], $user->password)) {
            $authenticatedUser = $user;
            break;
        }
    }

    // Vérifier le mot de passe
    if(!$authenticatedUser) {
        return response([
            'message' => 'Invalid credentials. Please check your email and password.'
        ], 401);
    }

    $token = $authenticatedUser->createToken('myapptoken')->plainTextToken;

    return response([
        'user' => $authenticatedUser,
        'token' => $token
    ], 200);
    }

    public function logout(Request $request) {
        auth()->user()->tokens()->delete();

        return [
            'message' => 'Déconnecté'
        ];
    }

    public function updateProfile(Request $request) {
        $user = auth()->user();
        
        $request->validate([
            'name' => 'sometimes|string',
            'avatar_url' => 'sometimes|nullable|string',
            'avatar' => 'sometimes|image|mimes:jpeg,png,jpg,gif,svg|max:4096',
        ]);

        if ($request->has('name')) {
            $user->name = $request->name;
        }

        if ($request->hasFile('avatar')) {
            $file = $request->file('avatar');
            $fileName = time() . '_' . uniqid() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('uploads/avatars'), $fileName);
            $user->avatar = '/uploads/avatars/' . $fileName;
        } elseif ($request->has('avatar_url')) {
            $user->avatar = $request->avatar_url;
        }

        $user->save();

        return response([
            'message' => 'Profile updated successfully',
            'user' => $user
        ], 200);
    }
}
