import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { DisableControlDirective } from '../directives/disable-control.directive';

import { AuthService } from '../auth/auth.service';
import { CitiesService } from './cities.service';
import { City } from './city.model';
import { LoginModel } from '../auth/login.model';
import { CountriesService } from '../countries/countries.service';
import { Country } from '../countries/country.model';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-cities',
  imports: [CommonModule, DisableControlDirective, ReactiveFormsModule],
  templateUrl: './cities.html',
  styleUrl: './cities.css',
})
export class Cities implements OnInit {
  private authService = inject(AuthService);
  private citiesService = inject(CitiesService);
  private countriesService = inject(CountriesService);

  cities = signal<City[]>([]);
  countries = signal<Country[]>([]);
  error = signal<string>('');

  cityForm = new FormGroup({
    name: new FormControl('', {
      validators: [Validators.required, Validators.minLength(2)]
    }),
    countryId: new FormControl('', {
      validators: [Validators.required]
    })
  });
  cityFormSubmitted = false;
  citiesForm = new FormGroup({
    cities: new FormArray([])
  });
  editCityId: string | null = null;

  initData() {
    this.countriesService.getCountries().subscribe({
      next: (countriesData) => {
        this.countries.set(countriesData);
        this.getCities();
      },
      error: (error) => {
        console.log(error.message);
      }
    });
  }

  getCities() {
    this.citiesService.getCities().subscribe({
      next: (responseData) => {
        this.cities.set(responseData);
        this.cities().forEach(city => {
          (this.citiesForm.get('cities') as FormArray).push(
            new FormGroup({
              id: new FormControl(city.cityId, {
                validators: [Validators.required]
              }),
              name: new FormControl({ value: city.name, disabled: true }, {
                validators: [Validators.required, Validators.minLength(2)]
              }),
              countryId: new FormControl({ value: city.countryId, disabled: true }, {
                validators: [Validators.required]
              })
            })
          );
        });
      },
      error: (error) => {
        console.log(error.message); //this.error.set(error.message);
      },
    });
  }

  getCityNameControl(idx: number) {
    const formArray = this.citiesForm.get('cities') as FormArray;
    return formArray.controls[idx]?.get('name');
  }

  ngOnInit() {
    this.initData();
  }

  onSubmit() {
    console.log("Form values:", this.cityForm.value);
    this.cityFormSubmitted = true;

    if (this.cityForm.invalid) return;

    this.citiesService.addCity(this.cityForm.value as City).subscribe({
      next: (responseData) => {
        (this.citiesForm.get('cities') as FormArray).clear();

        this.getCities();

        this.cityForm.reset();
        this.cityFormSubmitted = false;

        this.error.set('');
      },
      error: (error) => {
        this.showErrors(error);
      },
    });
  }

  onEdit(city: City): void {
    this.editCityId = city.cityId ?? null;
  }

  onUpdate(i: number): void {
    const formGroup = (this.citiesForm.get('cities') as FormArray).controls[i] as FormGroup;
    if (formGroup.invalid) return;

    const updateRequest: City = {
      cityId: formGroup.controls['id'].value,
      name: formGroup.controls['name'].value,
      countryId: formGroup.controls['countryId'].value
    };

    this.citiesService.updateCity(updateRequest).subscribe({
      next: (response: string) => {
        //console.log(response); // null
        this.editCityId = null;
        formGroup.reset(formGroup.value);
        this.error.set('');
      },
      error: (error: any) => {
        this.showErrors(error);
      },
    });
  }

  onDelete(city: City, i: number): void {
    if (confirm(`Are you sure you want to delete ${city.name}?`)) {
      this.citiesService.deleteCity(city.cityId ?? null).subscribe({
        next: (response: string) => {
          console.log(response);

          (this.citiesForm.get('cities') as FormArray).removeAt(i);
          this.cities().splice(i, 1);
        },
        error: (error: any) => {
          console.log(error);
        },
      })
    }
  }

  // refresh should be done automatically (e.g. after listing)
  // or we can use a middleware to check the expiration
  // we are using a button here for this demo project
  onRefresh() {
    this.authService.generateNewToken().subscribe({
      next: (response: LoginModel) => {
        localStorage['token'] = response.token;
        localStorage['refreshToken'] = response.refreshToken;

        this.getCities();
      },
      error: (error: any) => { console.log(error); }
    });
  }

  private showErrors(error: HttpErrorResponse): void {
    console.log(error.message); 
    if (error.status === 401) this.error.set('Unauthorized');
    else if (error.status === 409) this.error.set('City name already exists');
    setTimeout(() => this.error.set(''), 3000);
  }
}