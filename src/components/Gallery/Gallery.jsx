import React from 'react';
import candleWineBar from '../../assets/galery/gallery-candle-wine-bar.jpg';
import doughPrep from '../../assets/galery/gallery-dough-prep.jpg';
import pizzaWineTable from '../../assets/galery/gallery-pizza-wine-table.jpg';
import pizzaioloOven from '../../assets/galery/gallery-pizzaiolo-oven.jpg';
import sharedTable from '../../assets/galery/gallery-shared-table.jpg';
import wineShelves from '../../assets/galery/gallery-wine-shelves.jpg';
import './Gallery.css';

export default function Gallery() {
  const galleryItems = [
    {
      id: 1,
      image: sharedTable,
      title: 'Zbierz swoich przy stole',
      description: 'Gorąca pizza na środku, czerwone w kieliszkach i wieczór, który sam zwalnia tempo.',
    },
    {
      id: 2,
      image: pizzaioloOven,
      title: 'Pizza wychodzi z ognia',
      description: 'Kilka chwil w kamiennym piecu wystarczy, żeby rant złapał chrupkość, a środek został miękki.',
    },
    {
      id: 3,
      image: doughPrep,
      title: 'Tu zaczyna się smak',
      description: 'Ciasto robimy ręcznie i dajemy mu czas, bo dobrej pizzy nie da się pogonić.',
    },
    {
      id: 4,
      image: pizzaWineTable,
      title: 'Wpadnij na klasykę',
      description: 'Margherita, kieliszek wina i ciepło starej pizzerii. Prosto, ale dokładnie tak trzeba.',
    },
    {
      id: 5,
      image: wineShelves,
      title: 'Dobierzemy coś do pizzy',
      description: 'Od lekkiego czerwonego po coś bardziej wyrazistego. Powiedz, co jesz, resztę ogarniemy.',
    },
    {
      id: 6,
      image: candleWineBar,
      title: 'Zostań jeszcze chwilę',
      description: 'Po kolacji przenieś się do baru. Światło świec i spokojny gwar robią swoje.',
    },
  ];

  return (
    <section id="gallery" className="gallery-section">
      <div className="container gallery-container">
        <div className="gallery-heading">
          <h2>Wieczory w Bella Italia</h2>
        </div>

        <div className="gallery-grid" aria-label="Galeria restauracji Bella Italia">
          {galleryItems.map((item) => (
            <figure key={item.id} className="gallery-card">
              <img 
                src={item.image} 
                alt={item.title} 
                className="gallery-img" 
                loading="lazy" 
                width={640}
                height={item.id === 6 ? 426 : 480}
              />
              <figcaption className="gallery-caption">
                <span>{item.title}</span>
                <p>{item.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
