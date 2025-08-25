import { Routes } from '@angular/router';
import { ViewComponent } from './pages/view/view.component';
import { EditComponent } from './pages/edit/edit.component';
import { LoginComponent } from './pages/login/login.component';
import { MainGuard } from './services/main.guard';
import { AddComponent } from './pages/add/add.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: LoginComponent,
    },
    {
        path: 'view',
        component: ViewComponent,
        canActivate: [MainGuard]  
    },
    {
        path: 'add',
        component: AddComponent,
        canActivate: [MainGuard]  
    },
    {
        path: 'edit',
        component: EditComponent,
        canActivate: [MainGuard]
    }
];
