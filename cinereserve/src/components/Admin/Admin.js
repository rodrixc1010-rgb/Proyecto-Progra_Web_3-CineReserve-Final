import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import './Admin.css';

export default function Admin() {
  const [peliculas, setPeliculas] = useState([]);

  // 1. LEER (READ)
  const cargarPeliculas = () => {
    fetch('http://localhost:3001/api/peliculas')
      .then(res => res.json())
      .then(data => setPeliculas(data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    cargarPeliculas();
  }, []);

  // 2. CREAR (CREATE)
  const handleAgregar = async () => {
    const { value: formValues } = await Swal.fire({
      title: 'Agregar Nueva Película',
      background: '#1a1a1a',
      color: '#fff',
      html: `
        <input id="swal-input1" class="swal2-input" placeholder="Título">
        <input id="swal-input2" class="swal2-input" placeholder="Género">
        <input id="swal-input3" type="number" step="0.1" class="swal2-input" placeholder="Calificación (ej. 4.5)">
        <input id="swal-input4" class="swal2-input" placeholder="URL Imagen">
        <input id="swal-input5" class="swal2-input" placeholder="URL Trailer (Embed)">
      `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonColor: '#e50914',
      preConfirm: () => {
        return {
          titulo: document.getElementById('swal-input1').value,
          genero: document.getElementById('swal-input2').value,
          calificacionGlobal: document.getElementById('swal-input3').value,
          img: document.getElementById('swal-input4').value,
          trailer: document.getElementById('swal-input5').value
        }
      }
    });

    if (formValues) {
      fetch('http://localhost:3001/api/peliculas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formValues)
      }).then(() => {
        Swal.fire({ icon: 'success', title: '¡Agregada!', showConfirmButton: false, timer: 1500 });
        cargarPeliculas();
      });
    }
  };

  // 3. ACTUALIZAR (UPDATE)
  const handleEditar = async (peli) => {
    const { value: formValues } = await Swal.fire({
      title: 'Editar Película',
      background: '#1a1a1a',
      color: '#fff',
      html: `
        <input id="swal-input1" class="swal2-input" value="${peli.titulo}">
        <input id="swal-input2" class="swal2-input" value="${peli.genero}">
        <input id="swal-input3" type="number" step="0.1" class="swal2-input" value="${peli.calificacionGlobal}">
        <input id="swal-input4" class="swal2-input" value="${peli.img}">
        <input id="swal-input5" class="swal2-input" value="${peli.trailer}">
      `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonColor: '#e50914',
      preConfirm: () => {
        return {
          titulo: document.getElementById('swal-input1').value,
          genero: document.getElementById('swal-input2').value,
          calificacionGlobal: document.getElementById('swal-input3').value,
          img: document.getElementById('swal-input4').value,
          trailer: document.getElementById('swal-input5').value
        }
      }
    });

    if (formValues) {
      fetch(`http://localhost:3001/api/peliculas/${peli.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formValues)
      }).then(() => {
        Swal.fire({ icon: 'success', title: '¡Actualizada!', showConfirmButton: false, timer: 1500 });
        cargarPeliculas();
      });
    }
  };

  // 4. ELIMINACIÓN LÓGICA (DELETE)
  const handleEliminar = (id) => {
    Swal.fire({
      title: '¿Estás seguro?',
      text: "La película se ocultará de la cartelera.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e50914',
      cancelButtonColor: '#555',
      confirmButtonText: 'Sí, eliminar',
      background: '#1a1a1a',
      color: '#fff'
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3001/api/peliculas/eliminar/${id}`, {
          method: 'PUT' 
        }).then(() => {
          Swal.fire({ icon: 'success', title: 'Eliminada', text: 'Se aplicó la eliminación lógica.', background: '#1a1a1a', color: '#fff' });
          cargarPeliculas();
        });
      }
    });
  };

  return (
    <div className="admin-container">
      <h1 className="admin-titulo">Panel de Administración (CRUD)</h1>
      <button className="btn-agregar" onClick={handleAgregar}>+ Agregar Nueva Película</button>
      
      <div className="tabla-container">
        <table className="tabla-crud">
          <thead>
            <tr>
              <th>ID</th>
              <th>Póster</th>
              <th>Título</th>
              <th>Género</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {peliculas.map((peli) => (
              <tr key={peli.id}>
                <td>{peli.id}</td>
                <td><img src={peli.img} alt={peli.titulo} className="img-tabla" /></td>
                <td>{peli.titulo}</td>
                <td>{peli.genero}</td>
                <td>
                  <button className="btn-editar" onClick={() => handleEditar(peli)}>Editar</button>
                  <button className="btn-eliminar" onClick={() => handleEliminar(peli.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}