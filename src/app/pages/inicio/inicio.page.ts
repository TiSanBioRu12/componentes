import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { IonicModule } from '@ionic/angular';

import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

//crear una interface para definir propiedades que el componente lista va a tener
interface Componente {
  icon: string;
  name: string;
  redirectTo: string;
}

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: true,

  imports: [CommonModule, IonicModule, FormsModule, RouterLink],
})
export class InicioPage implements OnInit {
  //crear nuevo listado

  //componentes: any^[] = [];
  componentes: Componente[] = [
    {
      icon: 'american-football-outline',
      name: 'Action Sheet',
      redirectTo: '/action-sheet',
    },

    {
      icon: 'alert-circle-outline',
      name: 'Alert',
      redirectTo: '/alert',
    },

    {
      icon: 'cube-outline',
      name: 'Producto',
      redirectTo: '/producto',
    },
  ];

  constructor() {}

  ngOnInit() {}
}
