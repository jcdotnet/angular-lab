import { HttpClient, HttpHeaders } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { catchError, throwError } from "rxjs";
import { Country } from "./country.model";
import { environment } from "../../environments/environment";

@Injectable({
	providedIn: 'root'
})
export class CountriesService {
	private httpClient = inject(HttpClient);

	getCountries() {
		let headers = new HttpHeaders();
		headers = headers.append('Authorization', `Bearer ${localStorage['token']}`);

		return this.httpClient.get<Country[]>(
			`${environment.apiBaseUrl}countries`,
			{ headers: headers }
		).pipe(
			catchError((error) => {
				console.log(error);
				return throwError(() => new Error('could not fetch countries'));
			})
		);
	}

}