import { Routes } from '@angular/router';
import { Cities } from './cities/cities';
import { Login } from './auth/login';
import { Register } from './auth/register';
import { authGuard } from './auth/auth-guard';

export const routes: Routes = [
	{
		path: 'cities',
		component: Cities,
		canActivate: [authGuard]
	},
	{
		path: 'login',
		component: Login
	},
	{
		path: 'register',
		component: Register
	}
];
