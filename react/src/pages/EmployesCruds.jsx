import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { FaTrash, FaEdit } from "react-icons/fa";

const EmployesCruds = () => {
  const [employes, setEmployes] = useState([]);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [editId, setEditId] = useState(null);
  const [adding, setAdding] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  // Champs du formulaire
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [departement, setDepartement] = useState("");
  const [poste, setPoste] = useState("");
  const [salaire, setSalaire] = useState("");

  // ✅ URL de ton API Laravel
  //const API_URL = "http://localhost:8000/api/employes";
  const API_URL = "http://localhost:8000/api/employes";

  // ✅ Récupérer la liste des employés
  const fetchEmployes = async () => {
    try {
      const response = await axios.get(API_URL);
      setEmployes(response.data.sort((a, b) => b.id - a.id));
    } catch (error) {
      console.error("Erreur lors de la récupération :", error);
      setError("Impossible de récupérer les employés.");
    }
  };

  useEffect(() => {
    fetchEmployes();
  }, []);

  // ✅ Recherche filtrée
  const filteredEmployes = useMemo(() => {
    if (!searchTerm.trim()) return employes;
    const lower = searchTerm.toLowerCase();
    return employes.filter(
      (emp) =>
        emp.nom.toLowerCase().includes(lower) ||
        emp.prenom.toLowerCase().includes(lower) ||
        emp.departement.toLowerCase().includes(lower) ||
        emp.poste.toLowerCase().includes(lower)
    );
  }, [searchTerm, employes]);

  // ✅ Ajout ou modification
  const handleAddOrUpdateEmploye = async (e) => {
    e.preventDefault();
    setError("");

    if (!nom || !prenom || !departement || !poste || !salaire || !telephone) {
      setError("Veuillez remplir tous les champs !");
      return;
    }

    setAdding(true);

    const employeData = {
      nom,
      prenom,
      telephone,
      departement,
      poste,
      salaire,
      dateEmbauche: new Date().toISOString().slice(0, 10), // format YYYY-MM-DD
    };

    try {
      if (editId) {
        // ✅ Mise à jour d’un employé
        await axios.put(`${API_URL}/${editId}`, employeData, {
          headers: { "Content-Type": "application/json" },
        });
      } else {
        // ✅ Ajout d’un employé
        await axios.post(API_URL, employeData, {
          headers: { "Content-Type": "application/json" },
        });
      }

      resetForm();
      fetchEmployes();
    } catch (err) {
      console.error("Erreur soumission :", err.response?.data || err);
      setError("Erreur lors de l'enregistrement. Vérifiez vos champs.");
    } finally {
      setAdding(false);
    }
  };

  // ✅ Réinitialiser le formulaire
  const resetForm = () => {
    setNom("");
    setPrenom("");
    setTelephone("");
    setDepartement("");
    setPoste("");
    setSalaire("");
    setEditId(null);
    setError("");
  };

  // ✅ Préparer une modification
  const handleEditEmploye = (emp) => {
    setNom(emp.nom);
    setPrenom(emp.prenom);
    setTelephone(emp.telephone);
    setDepartement(emp.departement);
    setPoste(emp.poste);
    setSalaire(emp.salaire.toString());
    setEditId(emp.id);
  };

  // ✅ Supprimer un employé
  const handleDeleteEmploye = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cet employé ?")) return;
    setDeletingId(id);
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchEmployes();
    } catch (err) {
      console.error("Erreur suppression :", err);
      alert("Erreur lors de la suppression.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="container p-4">
      <h3
        style={{
          marginTop: "3px",
          color: "green",
          border: "1px dashed green",
          padding: "10px",
          textAlign: "center",
        }}
      >
        {editId ? "Modifier un employé" : "Ajouter un employé"}
      </h3>

      {error && <div className="alert alert-danger">{error}</div>}

      {/* ✅ Formulaire */}
      <form onSubmit={handleAddOrUpdateEmploye} className="mb-4">
        <div className="row g-2">
          <div className="col-md-3">
            <input
              type="text"
              placeholder="Nom"
              className="form-control"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              placeholder="Prénom"
              className="form-control"
              value={prenom}
              onChange={(e) => setPrenom(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              placeholder="Département"
              className="form-control"
              value={departement}
              onChange={(e) => setDepartement(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              placeholder="Poste"
              className="form-control"
              value={poste}
              onChange={(e) => setPoste(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <input
              type="number"
              placeholder="Salaire"
              className="form-control"
              value={salaire}
              onChange={(e) => setSalaire(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              placeholder="Téléphone"
              className="form-control"
              value={telephone}
              onChange={(e) => setTelephone(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-3">
          <button type="submit" className="btn btn-primary me-2">
            {adding
              ? editId
                ? "Modification..."
                : "Ajout en cours..."
              : editId
              ? "Modifier"
              : "Ajouter"}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={resetForm}
          >
            Annuler
          </button>
        </div>
      </form>

      {/* ✅ Barre de recherche */}
      <div className="container mt-3 w-50">
        <input
          type="text"
          className="form-control mb-4"
          placeholder="Rechercher un employé..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* ✅ Tableau des employés */}
      <table className="table table-bordered table-striped">
        <thead className="table-primary">
          <tr>
            <th>ID</th>
            <th>Nom et Prénom</th>
            <th>Département</th>
            <th>Poste</th>
            <th>Téléphone</th>
            <th>Salaire</th>
            <th>Date d’embauche</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredEmployes.length > 0 ? (
            filteredEmployes.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>
                  {emp.nom} {emp.prenom}
                </td>
                <td>{emp.departement}</td>
                <td>{emp.poste}</td>
                <td>{emp.telephone}</td>
                <td>{emp.salaire} FCFA</td>
                <td>
                  {emp.dateEmbauche
                    ? new Date(emp.dateEmbauche).toLocaleDateString()
                    : ""}
                </td>
                <td>
                  <button
                    className="btn btn-outline-warning btn-sm me-2"
                    onClick={() => handleEditEmploye(emp)}
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => handleDeleteEmploye(emp.id)}
                    disabled={deletingId === emp.id}
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="text-center">
                Aucun employé trouvé
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EmployesCruds;
