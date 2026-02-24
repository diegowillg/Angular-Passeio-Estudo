import { Component, OnInit } from '@angular/core';
import { LayoutProps } from './layoutprops';
import { Router, ActivatedRoute } from '@angular/router';
import { filter, map } from 'rxjs/operators';  
import { AuthgoogleService } from '../../authgoogle.service';

@Component({
  selector: 'app-layout',
  standalone: false,
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent implements OnInit {
  props: LayoutProps = { title: '', subtitle: '' };

  constructor(
    private router: Router,
    private activateRoute: ActivatedRoute,
    private loginService: AuthgoogleService
  ) {}

  ngOnInit(): void {
    this.router.events
      .pipe(
        filter(() => this.activateRoute.firstChild !== null),  
        map(() => this.obterPropriedadesLayout())  
      )
      .subscribe((props: LayoutProps) => this.props = props);  
  }

  obterPropriedadesLayout(): LayoutProps {
    let rotaFilha = this.activateRoute.firstChild;
    while (rotaFilha?.firstChild) {
      rotaFilha = rotaFilha.firstChild;
    }

    return rotaFilha?.snapshot.data as LayoutProps;  
  }

  logout() {
    this.loginService.logout();
  }
}