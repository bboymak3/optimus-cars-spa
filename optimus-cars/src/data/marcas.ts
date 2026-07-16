export interface Marca {
  nombre: string;
  slug: string;
  modelos: string[];
}

export const marcas: Marca[] = [
  {
    nombre: 'Chevrolet',
    slug: 'chevrolet',
    modelos: ['Sail', 'Spark', 'Cruze', 'Onix', 'Tracker', 'Equinox', 'Silverado', 'Colorado'],
  },
  {
    nombre: 'Toyota',
    slug: 'toyota',
    modelos: ['Yaris', 'Corolla', 'Camry', 'RAV4', 'Hilux', 'Fortuner', 'Land Cruiser', 'Prius'],
  },
  {
    nombre: 'Suzuki',
    slug: 'suzuki',
    modelos: ['Swift', 'Vitara', 'Jimny', 'Baleno', 'S-Cross', 'Ignis'],
  },
  {
    nombre: 'Hyundai',
    slug: 'hyundai',
    modelos: ['Accent', 'Tucson', 'Creta', 'Elantra', 'Santa Fe', 'Kona', 'i10', 'i20'],
  },
  {
    nombre: 'Kia',
    slug: 'kia',
    modelos: ['Picanto', 'Rio', 'Sportage', 'Seltos', 'Cerato', 'Sorento', 'Carnival', 'Stinger'],
  },
  {
    nombre: 'Nissan',
    slug: 'nissan',
    modelos: ['Sentra', 'Versa', 'Kicks', 'X-Trail', 'Frontier', 'Pathfinder', 'Altima'],
  },
  {
    nombre: 'Mazda',
    slug: 'mazda',
    modelos: ['Mazda 2', 'Mazda 3', 'CX-3', 'CX-5', 'CX-30', 'MX-5', 'CX-9'],
  },
  {
    nombre: 'Honda',
    slug: 'honda',
    modelos: ['Civic', 'Accord', 'City', 'HR-V', 'CR-V', 'Fit', 'Brio'],
  },
  {
    nombre: 'Volkswagen',
    slug: 'volkswagen',
    modelos: ['Golf', 'Polo', 'Vento', 'T-Cross', 'Tiguan', 'Amarok', 'Jetta', 'Taos'],
  },
  {
    nombre: 'BMW',
    slug: 'bmw',
    modelos: ['Serie 1', 'Serie 3', 'Serie 5', 'X1', 'X3', 'X5', 'X6', 'X7'],
  },
  {
    nombre: 'Mercedes-Benz',
    slug: 'mercedes-benz',
    modelos: ['Clase A', 'Clase C', 'Clase E', 'GLC', 'GLE', 'GLA', 'GLB', 'Sprinter'],
  },
  {
    nombre: 'Audi',
    slug: 'audi',
    modelos: ['A3', 'A4', 'A5', 'A6', 'Q2', 'Q3', 'Q5', 'Q7'],
  },
  {
    nombre: 'Ford',
    slug: 'ford',
    modelos: ['Focus', 'EcoSport', 'Ranger', 'Explorer', 'Mustang', 'Bronco', 'Territory', 'Maverick'],
  },
  {
    nombre: 'Peugeot',
    slug: 'peugeot',
    modelos: ['208', '2008', '308', '3008', '5008', 'Partner', 'Expert'],
  },
  {
    nombre: 'Renault',
    slug: 'renault',
    modelos: ['Kwid', 'Stepway', 'Sandero', 'Logan', 'Duster', 'Captur', 'Kangoo'],
  },
  {
    nombre: 'Subaru',
    slug: 'subaru',
    modelos: ['Impreza', 'XV', 'Forester', 'Outback', 'WRX', 'Crosstrek', 'BRZ'],
  },
  {
    nombre: 'Mitsubishi',
    slug: 'mitsubishi',
    modelos: ['Lancer', 'Outlander', 'ASX', 'Eclipse Cross', 'Mirage', 'Montero Sport'],
  },
  {
    nombre: 'Jeep',
    slug: 'jeep',
    modelos: ['Compass', 'Renegade', 'Cherokee', 'Grand Cherokee', 'Wrangler', 'Gladiator'],
  },
  {
    nombre: 'Lexus',
    slug: 'lexus',
    modelos: ['CT', 'IS', 'ES', 'NX', 'RX', 'UX', 'GX', 'LX'],
  },
  {
    nombre: 'Porsche',
    slug: 'porsche',
    modelos: ['Cayenne', 'Macan', '911', 'Panamera', 'Taycan', '718 Cayman', '718 Boxster'],
  },
];