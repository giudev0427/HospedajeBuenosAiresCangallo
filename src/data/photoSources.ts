/**
 * Registro de fuentes de las fotografías.
 *
 * Cuando una fotografía requiera atribución, se muestra aquí.
 * No eliminar créditos cuando una licencia los exija.
 */

export interface PhotoSource {
  image: string
  source: string
  author: string
  license: string
}

export const photoSources: PhotoSource[] = [
  {
    image: '/images/cangallo/entrada-cangallo.jpg',
    source: 'https://commons.wikimedia.org/wiki/File:Entrada_Cangallo.jpg',
    author: 'Ceda72',
    license: 'CC BY-SA 4.0',
  },
  {
    image: '/images/cangallo/pampa-galeras-01.jpg',
    source: 'https://commons.wikimedia.org/wiki/File:Pampa_Galeras_01.jpg',
    author: 'Abel Pardo López',
    license: 'CC BY 2.0',
  },
  {
    image: '/images/cangallo/pampa-galeras-02.jpg',
    source: 'https://commons.wikimedia.org/wiki/File:Pampa_Galeras_02.jpg',
    author: 'Abel Pardo López',
    license: 'CC BY 2.0',
  },
  {
    image: '/images/cangallo/pampa-galeras-03.jpg',
    source: 'https://commons.wikimedia.org/wiki/File:Pampa_Galeras_03.jpg',
    author: 'Abel Pardo López',
    license: 'CC BY 2.0',
  },
  {
    image: '/images/cangallo/pampa-galeras-04.jpg',
    source: 'https://commons.wikimedia.org/wiki/File:Pampa_Galeras_04.jpg',
    author: 'Abel Pardo López',
    license: 'CC BY 2.0',
  },
  {
    image: '/images/cangallo/ayacucho-altiplano.jpg',
    source:
      'https://commons.wikimedia.org/wiki/File:Ayacucho_Region_Peru_-_Altiplano2.jpg',
    author: 'Torox~commonswiki',
    license: 'Public domain',
  },
  {
    image: '/images/cangallo/ayacucho-sierra.jpg',
    source:
      'https://commons.wikimedia.org/wiki/File:Ayacucho_-_Per%C3%BA_(sierra_bonita).jpg',
    author: 'Deisy Alfaro Palacios',
    license: 'CC BY-SA 3.0',
  },
  {
    image: '/images/cangallo/rio-chanquilmayu.jpg',
    source:
      'https://commons.wikimedia.org/wiki/File:Espuma_entre_las_rocas_en_el_r%C3%ADo_Chanquilmayu.jpg',
    author: 'Toronjil azul',
    license: 'CC BY-SA 4.0',
  },
  {
    image: '/images/cangallo/vicunas-hualla.jpg',
    source:
      'https://commons.wikimedia.org/wiki/File:Vicu%C3%B1as_en_hualla_simplemente_hermoso.JPG',
    author: 'Melchorin',
    license: 'CC BY-SA 4.0',
  },
  {
    image: '/images/cangallo/catedral-ayacucho.jpg',
    source:
      'https://commons.wikimedia.org/wiki/File:Catedral_de_Ayacucho_(39517588591).jpg',
    author: 'EduardoZambrano',
    license: 'CC BY-SA 2.0',
  },
  {
    image: '/images/cangallo/amancer-tiquihua.jpg',
    source:
      'https://commons.wikimedia.org/wiki/File:Amanecer_de_pueblo_Tiquihua_Ayacucho.jpg',
    author: 'Gianina Rupire',
    license: 'CC BY-SA 4.0',
  },
  {
    image: '/images/cangallo/ayacucho-catedral-noche.jpg',
    source:
      'https://commons.wikimedia.org/wiki/File:Ayacucho_church_by_night.jpg',
    author: 'AgainErick',
    license: 'CC BY-SA 3.0',
  },
]