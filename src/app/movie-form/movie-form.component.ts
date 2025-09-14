import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IonInput, IonButton, IonContent, IonTitle, IonImg, IonItem } from "@ionic/angular/standalone";
import { Conn } from '../services/conn';
import { PeliculaRepository } from '../repository/Pelicula.repository';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-movie-form',
  templateUrl: './movie-form.component.html',
  styleUrls: ['./movie-form.component.scss'],
  imports: [IonItem, IonImg, IonInput, IonTitle, IonContent, FormsModule, ReactiveFormsModule, IonButton],
})
export class MovieFormComponent implements OnInit {

  router = inject(Router);

  form = new FormGroup({
    nombre: new FormControl("", Validators.required),
    descripcion: new FormControl("", Validators.required),
    imagen: new FormControl("", Validators.required),
  });

  private route = inject(ActivatedRoute);
  isEditMode = false;
  peliculaId: number | null = null;

  mensage = signal("");

  get nombre() {
    return this.form.get('nombre') as FormControl;
  }

  get descripcion() {
    return this.form.get('descripcion') as FormControl;
  }

  get imagen() {
    return this.form.get('imagen') as FormControl;
  }

  conn = inject(Conn);
  peliculaRepository = new PeliculaRepository();

  guardarDatos() {
    if (this.form.invalid) {
      this.mensage.set("Los datos no han sido llenados correctamente");
      return;
    }

    const { nombre, descripcion, imagen } = this.form.value;

    if (this.isEditMode && this.peliculaId) {
      // Si estamos editando, actualizar la película existente
      this.peliculaRepository.update(
        this.conn,
        this.peliculaId,
        nombre ?? "",
        descripcion ?? "",
        imagen ?? ""
      ).then(() => {
        this.router.navigate(["/home"]);
      }).catch(error => {
        console.error("Error al actualizar:", error);
        this.mensage.set("Error al actualizar la película");
      });
    } else {
      // Si es nueva, insertarla
      this.peliculaRepository.insert(
        this.conn,
        nombre ?? "",
        descripcion ?? "",
        imagen ?? ""
      ).then(() => {
        this.router.navigate(["/home"]);
      }).catch(error => {
        console.error("Error al guardar:", error);
        this.mensage.set("Error al guardar la película");
      });
    }
  }

  ngOnInit() {
    // Obtener el ID de la URL si existe (para editar)
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.peliculaId = +id; // Convertir a número
        this.loadPeliculaData(this.peliculaId);
      }
    });
  }

  loadPeliculaData(id: number) {
    this.peliculaRepository.getById(this.conn, id)
      .then((result) => {
        if (result.rows.length > 0) {
          const pelicula = result.rows.item(0);
          this.form.patchValue({
            nombre: pelicula.nombre,
            descripcion: pelicula.descripcion,
            imagen: pelicula.imagen
          });
        } else {
          this.mensage.set("No se encontró la película");
          this.router.navigate(['/home']);
        }
      })
      .catch(error => {
        console.error('Error al cargar la película:', error);
        this.mensage.set("Error al cargar los datos");
      });
  }
}