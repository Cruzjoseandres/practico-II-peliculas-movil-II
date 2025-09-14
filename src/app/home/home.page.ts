import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonButton, IonFab, IonFabButton, IonIcon, IonImg, IonCardTitle, IonCardHeader, IonCard, IonCardContent, IonGrid, IonCol, IonText, IonLabel, IonRow } from '@ionic/angular/standalone';
import { PeliculaRepository } from '../repository/Pelicula.repository';
import { Conn } from '../services/conn';
import { CommonModule } from '@angular/common';
import { Pelicula } from '../models/Peliculas';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonRow, IonLabel, IonText, IonCol, IonGrid, IonCardContent, IonCard, IonCardHeader, IonIcon, IonFabButton, IonFab,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    CommonModule,
    IonList,
    IonItem, IonButton, IonImg, IonCardTitle],
})
export class HomePage {
  peliculaRepository = new PeliculaRepository();
  conn = inject(Conn);
  listPelicula: Pelicula[] = [];
  router = inject(Router);

  ionViewWillEnter() {
    this.getListPelicula();
  }

  getListPelicula() {
    this.peliculaRepository.select(this.conn).then((response) => {
      this.listPelicula = [];
      if (response.rows.length > 0) {
        for (let index = 0; index < response.rows.length; index++) {
          const element = response.rows.item(index);
          this.listPelicula.push(element);
        }
      }
    });
  }

  editar(id: number | null | undefined) {
  if (id === undefined || id === null) {
    console.error('Error: ID inválido');
    return;
  }
  this.router.navigate(['/movie-form', id]);
}

  delete(pelicula: Pelicula) {
    this.peliculaRepository.delete(this.conn, pelicula.id!)
      .then(() => {
        this.getListPelicula(); // Actualiza la lista después de eliminar
      })
      .catch((error) => {
        console.error('Error al eliminar:', error);
      });
  }


  addPelicula() {
    this.router.navigate(['/movie-form']);
  }
}
