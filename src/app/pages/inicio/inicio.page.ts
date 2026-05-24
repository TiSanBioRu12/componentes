import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { IonicModule } from '@ionic/angular';

import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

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

    {
      icon: 'person-outline',
      name: 'Avatar',
      redirectTo: '/avatar',
    },

    {
      icon: 'radio-button-on-outline',
      name: 'Button',
      redirectTo: '/button',
    },
  ];

  constructor() {}

  ngOnInit() {}
}
