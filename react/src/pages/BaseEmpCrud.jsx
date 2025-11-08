import React, { useEffect, useState, useRef, useMemo } from "react";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";

/**
 * Gestion des employés avec ajout / modification / suppression
 * + Champ de recherche par nom, prénom, poste et salaire
 */
const EmployesCruds = () => {
  const [employes, setEmployes] = useState([]);
  const [editingEmployeId, setEditingEmployeId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [adding, setAdding] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const formRef = useRef(null);

  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [departement, setDepartement] = useState("");
  const [poste, setPoste] = useState("");
  const [telephone, setTelephone] = useState("");
  const [salaire, setSalaire] = useState("");
 

  const fetchEmployes = () => {
    axios
      .get("http://localhost:8080/api/employes")
      //tri croissant par id:
      //.then((res) => setEmployes(res.data))
      .then((res) => setEmployes(res.data.sort((a,b)=>b.id-a.id)))
      .catch((err) =>
        console.error("Erreur lors de la récupération des employés", err)
      );
  };

  useEffect(() => {
    fetchEmployes();
  }, []);

  const handleSearchChange = (e) => setSearchTerm(e.target.value);

  const filteredEmployes = useMemo(() => {
    if (!searchTerm.trim()) return employes;

    const lower = searchTerm.toLowerCase();
    return employes.filter((emp) => {
      //const salaireStr = emp.salaire?.toString() || "";
      return (
        emp.nom.toLowerCase().includes(lower) ||
        emp.prenom.toLowerCase().includes(lower) ||
        emp.poste.toLowerCase().includes(lower) ||
        emp.departement.toLowerCase().includes(lower)
        //salaireStr.includes(lower)
      );
    });
  }, [searchTerm, employes]);

  

  const handleAddOrUpdateEmploye = async (e) => {
    e.preventDefault();
    setError("");

    if (!nom.trim() || !prenom.trim() || !salaire.trim() || !telephone.trim() || !poste.trim() || !departement.trim()) {
      setError("Tous les champs du formulaire sont obligatoires !");
      return;
    }

    setAdding(true);

    const employeData = {
      nom: nom.trim(),
      prenom: prenom.trim(),
      telephone: telephone.trim(),
      departement: departement.trim(),
      poste: poste.trim(),
      dateEmbauche: new Date().toLocaleDateString("fr-CA"),
      salaire: parseFloat(salaire.trim()),
    };

    try {
      if (editingEmployeId) {
        await axios.put(`http://localhost:8080/api/employes/${editingEmployeId}`, employeData);
      } else {
        await axios.post("http://localhost:8080/api/employes", employeData);
      }

      resetForm();
      fetchEmployes();
    } catch (err) {
      console.error("Erreur lors de la soumission du formulaire !", err);
      setError("Erreur lors de la soumission du formulaire. Veuillez réessayer.");
    } finally {
      setAdding(false);
    }
  };

  const resetForm = () => {
    setNom("");
    setPrenom("");
    setTelephone("");
    setDepartement("");
    setPoste("");
    setSalaire("");
    setEditingEmployeId(null);
    setError("");
  };

  const handleEditEmploye = (emp) => {
    setNom(emp.nom);
    setPrenom(emp.prenom);
    setTelephone(emp.telephone);
    setDepartement(emp.departement);
    setPoste(emp.poste);
    setSalaire(emp.salaire.toString());
    setEditingEmployeId(emp.id);
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCancelEdit = () => resetForm();

  const handleDeleteEmploye = async (empId) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cet employé ?")) return;
    setDeletingId(empId);

    try {
      await axios.delete(`http://localhost:8080/api/employes/${empId}`);
      fetchEmployes();
    } catch (err) {
      console.error("Erreur lors de la suppression !", err);
      alert("Erreur lors de la suppression ! Veuillez réessayer.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="container p-4">
      <h2 className="text-center mt-4">
        {editingEmployeId ? "Modifier un employé" : "Ajouter un nouvel employé"}
      </h2>
      {error && <div className="alert alert-danger w-50 mx-auto">{error}</div>}

     {/* <div className="mb-3"> <div className="col-md-3">  className="container mt-4 w-50"*/ }
     <div >
        <form ref={formRef} onSubmit={handleAddOrUpdateEmploye}>
          <div className="row g-2">
          <div className="col-md-3">
            <label htmlFor="nom" className="form-label">Nom</label>
            <input type="text" className="form-control" id="nom" value={nom} onChange={(e) => setNom(e.target.value)} disabled={adding} required />
          </div>
          <div className="col-md-3">
            <label htmlFor="prenom" className="form-label">Prénom</label>
            <input type="text" className="form-control" id="prenom" value={prenom} onChange={(e) => setPrenom(e.target.value)} disabled={adding} required />
          </div>
          <div className="col-md-3">
            <label htmlFor="telephone" className="form-label">Téléphone</label>
            <input type="text" className="form-control" id="telephone" value={telephone} onChange={(e) => setTelephone(e.target.value)} disabled={adding} required />
          </div>
          <div className="col-md-3">
            <label htmlFor="departement" className="form-label">Département</label>
            <select className="form-select" id="departement" value={departement} onChange={(e) => setDepartement(e.target.value)} disabled={adding} required>
              <option value="">-- Sélectionner un département --</option>
              <option value="INFORMATIQUE">INFORMATIQUE</option>
              <option value="Sécurité">Sécurité</option>
              <option value="MARKETING">MARKETING</option>
            </select>
          </div>
          <div className="col-md-3">
            <label htmlFor="poste" className="form-label">Poste</label>
            <input type="text" className="form-control" id="poste" value={poste} onChange={(e) => setPoste(e.target.value)} disabled={adding} required />
          </div>
          <div className="col-md-3">
            <label htmlFor="salaire" className="form-label">Salaire</label>
            <input type="number" step="0.01" className="form-control" id="salaire" value={salaire} onChange={(e) => setSalaire(e.target.value)} disabled={adding} required />
          </div>
          <div className="d-flex justify-content-between">
            <button type="submit" className="btn btn-primary" disabled={adding}>
              {adding ? (editingEmployeId ? "Modification..." : "Ajout en cours...") : (editingEmployeId ? "Modifier" : "Ajouter")}
            </button>
            {editingEmployeId && (
              <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>
                Annuler
              </button>
            )}
          </div>
                  </div>
        </form>
      </div>

      <h2 className="text-center mt-5">Liste des employés</h2>

      {/* Champ de recherche des employés */}
      <div className="container mt-3 w-50">
        <label htmlFor="search" className="form-label fw-bold">
          Rechercher un employé (nom, prénom, poste ou département)
        </label>
        <input
          type="text"
          id="search"
          className="form-control mb-4"
          placeholder="Tapez pour filtrer..."
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>

      <div className="d-flex justify-content-center">
        <table className="table table-striped table-bordered w-80">
          <thead className="table-primary">
            <tr>
              <th>ID</th>
              <th>Nom complet</th>
              <th>Contact</th>
              <th>Département</th>
              <th>Poste</th>
              <th>Salaire</th>
              <th>Date début</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
               {filteredEmployes.slice(0,10).map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.nom} {emp.prenom}</td>
                <td>{emp.telephone}</td>
                <td>{emp.departement}</td>
                <td>{emp.poste}</td>
                <td>{emp.salaire}</td>
                <td>{new Date(emp.dateEmbauche).toLocaleDateString("fr-FR")}</td>
                <td>
                <Link
                  to={`/employes/${emp.id}`}
                  className="btn btn-outline-info btn-sm me-2"
                  title="Voir les détails"
                  >
                  Détails
                  </Link>
                  <button
                  className="btn btn-outline-warning btn-sm me-2"
                  onClick={() => handleEditEmploye(emp)}
                  title="Modifier"
                  >
                  <FaEdit />
                  </button>
                  <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => handleDeleteEmploye(emp.id)}
                  disabled={deletingId === emp.id}
                  title="Supprimer"
                  >
                  <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
     </div>
      {/*  */ }
      
    </div>
  );
};
export default EmployesCruds;
