import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const EmployeDetail = () => {
  const { id } = useParams();
  const [employe, setEmploye] = useState(null);
  const detailRef = useRef(null);

  useEffect(() => {
    axios.get(`http://localhost:8080/api/employes/${id}`)
      .then((res) => setEmploye(res.data))
      .catch((err) => console.error('Erreur de chargement', err));
  }, [id]);

  const generatePDF = () => {
    const input = detailRef.current;

    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save(`employe_${employe.id}.pdf`);
    });
  };

  if (!employe) return <div>Chargement...</div>;

  return (
    <div className="container mt-4" ref={detailRef}>
      <h2>Détails de l'employé #{employe.id}</h2>
      <p><strong>Nom :</strong> {employe.nom}</p>
      <p><strong>Prénom :</strong> {employe.prenom}</p>
      <p><strong>Téléphone :</strong> {employe.telephone}</p>
      <p><strong>Département :</strong> {employe.departement}</p>
      <p><strong>Poste :</strong> {employe.poste}</p>
      <p><strong>Salaire :</strong> {employe.salaire} FCFA</p>
      <p><strong>Date d'embauche :</strong> {new Date(employe.dateEmbauche).toLocaleDateString('fr-FR')}</p>

      <button className="btn btn-danger mt-3" onClick={generatePDF}>
        Télécharger en PDF
      </button>
    </div>
  );
};

export default EmployeDetail;
