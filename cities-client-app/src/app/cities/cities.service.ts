import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

import { Citizen, City } from './city.model';
import { environment } from '../../environments/environment';

const API_BASE_URL = environment.apiBaseUrl

@Injectable({
	providedIn: 'root'
})
export class CitiesService {
	private httpClient = inject(HttpClient);

	addCity(city: City) {
		let headers = new HttpHeaders();
		headers = headers.append('Authorization', 
			`Bearer ${localStorage['token']}`
		);
		console.log("addCity: ", city);
		return this.httpClient.post<City>(
			API_BASE_URL + 'cities',
			city,
			{ headers : headers }
		)
	}

	getCities() {
		let headers = new HttpHeaders();
		headers = headers.append('Authorization', 
			`Bearer ${localStorage['token']}`
		);
		return this.httpClient.get<City[]>(
			API_BASE_URL + 'cities',
			{ headers : headers }
		).pipe(
			catchError((error) => {
				console.log(error);
				return throwError(() => new Error('could not fetch cities'));
			})
		);
	}

	updateCity(city: City) {
		let headers = new HttpHeaders();
		headers = headers.append('Authorization', 
			`Bearer ${localStorage['token']}`
		);
		return this.httpClient.put<string>(
			`${API_BASE_URL}cities/${city.cityId}`,
			city,
			{ headers : headers }
		)
	}

	deleteCity(id: string | null) {
		let headers = new HttpHeaders();
		headers = headers.append('Authorization', 
			`Bearer ${localStorage['token']}`
		);
		return this.httpClient.delete<string>(
			`${API_BASE_URL}cities/${id}`,
			{ headers : headers }
		)
	}

	addCitizen(cityId: string, citizen: Citizen) {
		let headers = new HttpHeaders();
		headers = headers.append('Authorization', 
			`Bearer ${localStorage['token']}`
		);
		return this.httpClient.post<Citizen>(
			`${API_BASE_URL}cities/${cityId}/Citizens`,
			citizen,
			{ headers : headers }
		);
	}
}