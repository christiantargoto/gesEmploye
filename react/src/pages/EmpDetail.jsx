import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
const EmployeDetail = () => {
const { id } = useParams();
const [employe, setEmploye] = useState(null);
useEffect(() => {
axios.get(`http://localhost:8080/api/employes/${id}`)
.then((res) => setEmploye(res.data))
.catch((err) => console.error('Erreur de chargement', err));
}, [id]);
if (!employe) return <div>Chargement...</div>;
return (
<div className="container mt-4">
<h2>Détails de l'employé #{employe.id}</h2>
<p><strong>Nom :</strong> {employe.nom}</p>
<p><strong>Prénom :</strong> {employe.prenom}</p>
<p><strong>Téléphone :</strong> {employe.telephone}</p>
<p><strong>Département :</strong> {employe.departement}</p>
<p><strong>Poste :</strong> {employe.poste}</p>
<p><strong>Salaire :</strong> {employe.salaire} FCFA</p>
<p><strong>Date d'embauche :</strong> {new
Date(employe.dateEmbauche).toLocaleDateString('fr-FR')}</p>
</div>
);
};
export default EmployeDetail;