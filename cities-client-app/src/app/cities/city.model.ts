export interface City {
  cityId?: string;
  name: string;
  countryId: string
}

export interface Citizen {
  id?: string;   
  fullName: string;   
  dateOfBirth: string;
  address: string;    
  cityId: string;  
  cityName?: string; 
}