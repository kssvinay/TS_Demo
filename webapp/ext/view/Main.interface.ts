

/**
 * Union Type
 */
export type Gender = "Male" | "Female" | "Unknown";

/**
 * Union Type (string literals)
 */
export type Feature = "UI5" | "CAP" | "BTP";

/**
 * Nullable utility
 */
export type Nullable<T> = T | null;
// export type Nullable<string> = string | null;
// export type Nullable<number> = number | null;
// export type Nullable<object> = object | null;

/**
 * ===============================
 * Sub Interfaces (Nested Types)
 * ===============================
 */

/**
 * City Interface
 */
export interface City {
  Name: string;
  CountryRegion: string;
  Region: string;
}

/**
 * Address Interface
 */
export interface AddressInfo {
  Address: string;
  City: City;
}

/**
 * ===============================
 * Base Interface
 * ===============================
 */

/**
 * Base reusable structure
 */
export interface BasePerson {
  UserName: string;
  FirstName: string;
  LastName: string;
}

/**
 * Combine multiple structures
 */
type PersonDetails = {
  MiddleName?: Nullable<string>;
  Gender: Gender;
  Age?: Nullable<number>;
};

/**
 * ===============================
 * Final Person Interface with Intersection
 * ===============================
 */

/**
 *   - Intersection
 *   - Union
 *   - Nested interfaces
 *   - Nullable ( Generics )
 */
export type Person = BasePerson & PersonDetails & {

  Emails: string[];

  FavoriteFeature: Feature;

  Features: Feature[];

  AddressInfo: AddressInfo[];

  HomeAddress?: Nullable<AddressInfo>;

};

/**
 * ===============================
 * Response Type
 * ===============================
 */
export type PeopleResponse = Person[];



// types & interfaces
    // • Use interface → for object shapes
    // • Use type → for combinations, arrays, unions, aliases
