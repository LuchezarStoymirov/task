export interface Address {
  street: string;
  suite: string;
  city: string;
}

export interface Company {
  name: string;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone?: string;
  website?: string;
  address: Address;
  company?: Company;
}

export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}
