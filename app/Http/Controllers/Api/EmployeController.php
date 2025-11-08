<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Employe;

class EmployeController extends Controller
{
    public function index()
    {
        return response()->json(Employe::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:100',
            'prenom' => 'required|string|max:100',
            'telephone' => 'required|string|max:20',
            'departement' => 'required|string|max:100',
            'poste' => 'required|string|max:100',
            'salaire' => 'required|numeric',
            'dateEmbauche' => 'required|date',
        ]);

        $employe = Employe::create($validated);
        return response()->json($employe, 201);
    }

    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:100',
            'prenom' => 'required|string|max:100',
            'telephone' => 'required|string|max:20',
            'departement' => 'required|string|max:100',
            'poste' => 'required|string|max:100',
            'salaire' => 'required|numeric',
            'dateEmbauche' => 'required|date',
        ]);

        $employe = Employe::findOrFail($id);
        $employe->update($validated);

        return response()->json($employe);
    }

    public function destroy($id)
    {
        Employe::destroy($id);
        return response()->json(['message' => 'Employé supprimé']);
    }
}
